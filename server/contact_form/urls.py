from django.urls import path
from .views import ContactMessageView, ContactMessageListView, ContactMessageDetailView  

urlpatterns = [
    path('', ContactMessageView.as_view(), name='contact-form'),
    path('all/', ContactMessageListView.as_view(), name='contact-messages-list'),
    path('<int:message_id>/', ContactMessageDetailView.as_view(), name='contact-message-detail'),
]