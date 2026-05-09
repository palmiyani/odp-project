package com.opd.repository;

import com.opd.model.Consultation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ConsultationRepository extends JpaRepository<Consultation, Long> {

    // All consultations for a patient (via appointment -> patient)
    List<Consultation> findByAppointmentPatientId(Long patientId);

    // Get consultation for a specific appointment
    Optional<Consultation> findByAppointmentId(Long appointmentId);

    // Filter by status (PENDING / COMPLETED)
    List<Consultation> findByStatus(Consultation.ConsultationStatus status);
}
