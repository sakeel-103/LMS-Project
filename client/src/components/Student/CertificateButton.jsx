import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { jsPDF } from 'jspdf';
import { AuthContext } from '../../context/AuthContext';

const CertificateButton = ({ id, totalVideo, courseTitle }) => {
    const { firstName, lastName, email } = useContext(AuthContext);

    const [hideButton, setHideButton] = useState(true);

    const checkProgress = (progress) => {
        let totalProgress = 0;

        progress?.forEach(p => {
            const current = Math.min(100, Math.ceil((p?.watched_seconds / p?.video_duration) * 100));
            totalProgress += current;
        });

        if (totalProgress >= totalVideo * 100) {
            setHideButton(false);
        }
    };

    const checkCompletion = async () => {
        try {
            const res = await axios.get(`/api/v1/video-progress/?course=${id}`);
            if (res?.data?.length === totalVideo) {
                checkProgress(res?.data);
            }
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        checkCompletion();
    }, [id, totalVideo]);

    const handleDownloadCertificate = () => {
        if (hideButton) return;

        const studentName = `${firstName} ${lastName}`.trim() || email?.split("@")[0] || "Student";

        const today = new Date();
        const dateStr = today.toLocaleDateString();

        const doc = new jsPDF({
            orientation: "landscape",
            unit: "pt",
            format: [900, 650],
        });

        // --- Certificate Drawing (same as before) ---
        doc.setDrawColor("#1e293b");
        doc.setLineWidth(8);
        doc.rect(10, 10, 880, 630);

        doc.setDrawColor("#FFD700");
        doc.setLineWidth(6);
        doc.line(10, 10, 80, 10);
        doc.line(10, 10, 10, 80);
        doc.line(890, 10, 820, 10);
        doc.line(890, 10, 890, 80);
        doc.line(10, 640, 10, 570);
        doc.line(10, 640, 80, 640);
        doc.line(890, 640, 820, 640);
        doc.line(890, 640, 890, 570);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(24);
        doc.setTextColor("#1e293b");
        doc.text("TrackAcademy", 40, 60);

        doc.setFont("times", "bold");
        doc.setFontSize(36);
        doc.setTextColor("#22223b");
        doc.text("CERTIFICATE OF", 450, 120, { align: "center" });
        doc.text("COMPLETION", 450, 170, { align: "center" });

        doc.setFont("times", "italic");
        doc.setFontSize(32);
        doc.setTextColor("#2563eb");
        doc.text(studentName.replace(/[^a-zA-Z0-9 ]/g, ''), 450, 230, { align: "center" });

        doc.setFont("helvetica", "normal");
        doc.setFontSize(16);
        doc.setTextColor("#22223b");
        doc.text("has successfully completed the online course:", 450, 260, { align: "center" });

        doc.setFont("times", "bold");
        doc.setFontSize(22);
        doc.setTextColor("#1e293b");
        doc.text(courseTitle.toUpperCase(), 450, 295, { align: "center" });

        doc.setFont("helvetica", "normal");
        doc.setFontSize(13);
        doc.setTextColor("#444");
        doc.text(
            "This professional has demonstrated initiative and a commitment to deepening their skills and advancing their career. Well done!",
            450,
            330,
            { align: "center", maxWidth: 700 }
        );

        doc.setFont("helvetica", "normal");
        doc.setFontSize(14);
        doc.setTextColor("#22223b");
        doc.text(`Date: ${dateStr}`, 120, 570);
        doc.text("CEO, TrackAcademy", 700, 570);
        doc.setFontSize(12);
        doc.text("(Signature)", 700, 590);

        doc.setDrawColor("#FFD700");
        doc.setFillColor("#FFD700");
        doc.circle(820, 70, 45, "FD");
        doc.setDrawColor("#1e293b");
        doc.setFillColor("#fff");
        doc.circle(820, 70, 35, "FD");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(28);
        doc.setTextColor("#1e293b");
        doc.text("DE", 820, 80, { align: "center" });

        doc.save(`Certificate_${courseTitle.replace(/\s+/g, "_")}.pdf`);
    };

    return (
        <div>
            <button
                onClick={handleDownloadCertificate}
                disabled={hideButton}
                className={`font-semibold px-4 py-2 rounded-lg shadow transition ${hideButton
                        ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                        : "bg-white text-teal-600 hover:bg-gray-100"
                    }`}
            >
                Download Certificate
            </button>
        </div>
    );
};

export default CertificateButton;
