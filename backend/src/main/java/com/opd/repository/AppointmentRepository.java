package com.opd.repository;

import com.opd.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    // Find all appointments between two timestamps (used for "today" filter)
    List<Appointment> findByAppointmentDateBetween(LocalDateTime start, LocalDateTime end);

    // All appointments for a specific patient
    List<Appointment> findByPatientId(Long patientId);

    // All appointments for a specific doctor
    List<Appointment> findByDoctorId(Long doctorId);
}
