package com.opd.service;

import com.opd.model.Appointment;
import com.opd.model.Consultation;
import com.opd.repository.AppointmentRepository;
import com.opd.repository.ConsultationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

/**
 * ConsultationService — projectapi layer for Consultation business logic
 */
@Service
@RequiredArgsConstructor
public class ConsultationService {

    private final ConsultationRepository consultationRepository;
    private final AppointmentRepository  appointmentRepository;

    /**
     * Save or update a consultation.
     * Expects: { appointmentId, bloodPressure, temperature, notes }
     */
    public Consultation saveConsultation(Map<String, Object> request) {
        Long appointmentId = Long.valueOf(request.get("appointmentId").toString());

        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found: " + appointmentId));

        // Upsert: update if already exists for the appointment
        Consultation consultation = consultationRepository
                .findByAppointmentId(appointmentId)
                .orElse(new Consultation());

        consultation.setAppointment(appointment);

        if (request.get("bloodPressure") != null)
            consultation.setBloodPressure(request.get("bloodPressure").toString());

        if (request.get("temperature") != null)
            consultation.setTemperature(Double.valueOf(request.get("temperature").toString()));

        if (request.get("notes") != null)
            consultation.setNotes(request.get("notes").toString());

        consultation.setStatus(Consultation.ConsultationStatus.PENDING);

        return consultationRepository.save(consultation);
    }

    /** Mark a consultation as COMPLETED and set appointment to COMPLETED */
    public Consultation markComplete(Long consultationId) {
        Consultation consultation = consultationRepository.findById(consultationId)
                .orElseThrow(() -> new RuntimeException("Consultation not found: " + consultationId));

        consultation.setStatus(Consultation.ConsultationStatus.COMPLETED);

        // Also mark the linked appointment as COMPLETED
        Appointment appt = consultation.getAppointment();
        appt.setStatus(Appointment.AppointmentStatus.COMPLETED);
        appointmentRepository.save(appt);

        return consultationRepository.save(consultation);
    }

    /** All completed consultations for a patient */
    public List<Consultation> getConsultationsByPatient(Long patientId) {
        return consultationRepository.findByAppointmentPatientId(patientId);
    }

    /** All consultations */
    public List<Consultation> getAllConsultations() {
        return consultationRepository.findAll();
    }
}
