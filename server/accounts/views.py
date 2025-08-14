from rest_framework.views import APIView
from rest_framework.viewsets import ViewSet
from django.shortcuts import get_object_or_404
from rest_framework import generics, status, permissions
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.authentication import JWTAuthentication
from .serializers import PublicRegistrationSerializer, AdminRegistrationSerializer, OTPRequestSerializer, OTPVerifySerializer, PasswordResetVerifySerializer, CustomeTokenObtainPairSerializer, AdminTokenObtainPairSerializer, InstructorSerializer, InstructorAccessSerializer, InstructorPublicSerializer
from django.core.mail import send_mail
from django.conf import settings
from .models import OTP, User

# Verify the token
from rest_framework_simplejwt.tokens import AccessToken
from rest_framework_simplejwt.exceptions import InvalidToken, TokenError
def decode_jwt(token):
    try:
        access_token = AccessToken(token)
        payload = access_token.payload
        return payload
    except (InvalidToken, TokenError) as e:
        print(f"Invalid token: {e}")
        return None

# Public Registration View
class PublicRegistrationView(generics.CreateAPIView):
    serializer_class = PublicRegistrationSerializer
    permission_classes = [AllowAny]
    parser_classes = [MultiPartParser, FormParser]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(
            {'message': 'Registration successful!', 'user': serializer.data},
            status=status.HTTP_201_CREATED,
            headers=headers
        )

# Profile Image View
class ProfilePhotoView(APIView):
    permission_classes = [AllowAny]
    parser_classes = [MultiPartParser, FormParser]

    def get(self, request):
        email = request.query_params.get('email')
        if not email:
            return Response({'error': 'Email parameter is required.'}, status=status.HTTP_400_BAD_REQUEST)
        user = get_object_or_404(User, email=email)
        if user.profile_photo:
            url = request.build_absolute_uri(user.profile_photo.url)
            return Response({'profile_photo_url': url}, status=status.HTTP_200_OK)
        else:
            return Response({'error': 'No profile photo found for this user.'}, status=status.HTTP_404_NOT_FOUND)

    def patch(self, request):
        # Only authenticated instructors can update their own profile photo
        if not request.user.is_authenticated:
            return Response({'error': 'Authentication required.'}, status=status.HTTP_401_UNAUTHORIZED)
        if str(request.user.user_type) != str(User.INSTRUCTOR):
            return Response({'error': 'Only instructors can update their profile photo.'}, status=status.HTTP_403_FORBIDDEN)
        updated = False
        profile_photo = request.FILES.get('profile_photo')
        if profile_photo:
            request.user.profile_photo = profile_photo
            updated = True
        bio = request.data.get('bio')
        if bio is not None:
            request.user.bio = bio
            updated = True
        # Always save if either field is updated
        if updated:
            request.user.save()
        response_data = {}
        if request.user.profile_photo:
            url = request.build_absolute_uri(request.user.profile_photo.url)
            response_data['profile_photo_url'] = url
        if bio is not None:
            response_data['bio'] = request.user.bio
        if not updated:
            return Response({'error': 'No profile photo or bio provided.'}, status=status.HTTP_400_BAD_REQUEST)
        return Response(response_data, status=status.HTTP_200_OK)


class AdminRegistrationView(generics.CreateAPIView):
    serializer_class = AdminRegistrationSerializer
    permission_classes = [IsAdminUser]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(
            {'message': 'Admin registration successful!', 'user': serializer.data},
            status=status.HTTP_201_CREATED,
            headers=headers
        )
        
class OTPRequestView(generics.GenericAPIView):
    serializer_class = OTPRequestSerializer

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        email = serializer.validated_data['email']
        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response(
                {"error": "User with this email does not exist"},
                status=status.HTTP_404_NOT_FOUND
            )

        otp = OTP.create_otp(user)
        
        # Send email with OTP
        send_mail(
            'Your Verification OTP',
            f'Your OTP is: {otp.code}\nThis code will expire in 1 minute.',
            settings.DEFAULT_FROM_EMAIL,
            [user.email],
            fail_silently=False,
        )

        return Response(
            {"message": "OTP sent to your email"},
            status=status.HTTP_200_OK
        )

class OTPVerifyView(generics.GenericAPIView):
    serializer_class = OTPVerifySerializer

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        email = serializer.validated_data['email']
        otp_code = serializer.validated_data['otp']

        try:
            user = User.objects.get(email=email)
            otp = OTP.objects.get(user=user, code=otp_code)
        except User.DoesNotExist:
            return Response(
                {"error": "User not found"},
                status=status.HTTP_404_NOT_FOUND
            )
        except OTP.DoesNotExist:
            return Response(
                {"error": "Invalid OTP"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not otp.is_valid():
            otp.delete()
            return Response(
                {"error": "OTP has expired"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Mark user as verified
        user.is_verified = True
        user.save()

        return Response(
            {"message": "Email verified successfully"},
            status=status.HTTP_200_OK
        )
        
class PasswordResetVerifyView(generics.GenericAPIView):
    serializer_class = PasswordResetVerifySerializer

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        email = serializer.validated_data['email']
        otp_code = serializer.validated_data['otp']
        new_password = serializer.validated_data['new_password']

        try:
            user = User.objects.get(email=email)
            otp = OTP.objects.get(user=user, code=otp_code)
        except User.DoesNotExist:
            return Response(
                {"error": "User not found"},
                status=status.HTTP_404_NOT_FOUND
            )
        except OTP.DoesNotExist:
            return Response(
                {"error": "Invalid OTP"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not otp.is_valid():
            otp.delete()
            return Response(
                {"error": "OTP has expired or already used"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Update password
        user.set_password(new_password)
        user.save()
        
        # delete otp
        otp.delete()

        return Response(
            {"message": "Password reset successfully"},
            status=status.HTTP_200_OK
        )

class CustomeTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomeTokenObtainPairSerializer
    
class AdminTokenObtainPairView(TokenObtainPairView):
    serializer_class = AdminTokenObtainPairSerializer
    
class IsVerifiedAdminUser(permissions.BasePermission):
    message = 'Only verified admin users can access this endpoint.'

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        
        if not auth_header.startswith('Bearer '):
            return Response(
                {'error': 'Invalid authorization header'},
                status=status.HTTP_401_UNAUTHORIZED
            )
        
        token = auth_header.split(' ')[1]
        payload = decode_jwt(token)
        
        return payload.get('role') == '3'
    
class InstructorListView(generics.ListAPIView):
    serializer_class = InstructorSerializer
    permission_classes = [IsVerifiedAdminUser]  # Use custom permission
    authentication_classes = [JWTAuthentication]
    
    def get_queryset(self):
        return User.objects.filter(user_type=User.INSTRUCTOR)
    
    def list(self, request, *args, **kwargs):
        queryset = self.get_queryset()
        serializer = self.get_serializer(queryset, many=True)
        return Response({
            'status': 'success',
            'instructors': serializer.data,
            'count': queryset.count()
        })
        
class AlterInstructorAccessView(generics.GenericAPIView):
    permission_classes = [IsVerifiedAdminUser]
    serializer_class = InstructorAccessSerializer
    
    def patch(self, request, pk):
        try:
            instructor = User.objects.get(pk=pk, user_type=User.INSTRUCTOR)
        except User.DoesNotExist:
            return Response(
                {'detail': 'Instructor not found.'},
                status=status.HTTP_404_NOT_FOUND
            )
            
        serializer = self.get_serializer(instructor, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        
        return Response({
            'status': 'success',
            'message': 'Instructor access updated successfully',
        })
            
class UserCountViewSet(ViewSet):
    permission_classes = [AllowAny]

    def list(self, request):
        queryset = User.objects.all()
        
        user_type = request.query_params.get('user_type')
        
        if user_type:
            queryset = queryset.filter(user_type=user_type)
        
        count = queryset.count()
        
        return Response({
            'count': count,
            'filters': {
                'user_type': user_type
            }
        })

# Public endpoint for listing instructors
class PublicInstructorListView(generics.ListAPIView):
    serializer_class = InstructorPublicSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return User.objects.filter(user_type=User.INSTRUCTOR, has_access=True, is_verified=True)