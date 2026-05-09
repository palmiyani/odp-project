package com.opd.service;

import com.opd.model.Appointment;
import com.opd.model.Doctor;
import com.opd.model.Patient;
import com.opd.repository.AppointmentRepository;
import com.opd.repository.DoctorRepository;
import com.opd.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;

/**
 * AppointmentService — projectapi layer for Appointment business logic
 */
@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    /**
     * Book a new appointment.
     * Expects: { patientId, doctorId, appointmentDate (ISO string) }
     */
    public Appointment bookAppointment(Map<String, Object> request) {
        Long patientId = Long.valueOf(request.get("patientId").toString());
        Long doctorId  = Long.valueOf(request.get("doctorId").toString());
        String dateStr = request.get("appointmentDate").toString();

        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found: " + patientId));
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found: " + doctorId));

        Appointment appointment = Appointment.builder()
                .patient(patient)
                .doctor(doctor)
                .appointmentDate(LocalDateTime.parse(dateStr))
                .status(Appointment.AppointmentStatus.SCHEDULED)
                .build();

        return appointmentRepository.save(appointment);
    }

    /** All appointments */
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    /** Appointments scheduled for today only */
    public List<Appointment> getTodayAppointments() {
        LocalDateTime start = LocalDate.now().atStartOfDay();
        LocalDateTime end   = LocalDate.now().atTime(LocalTime.MAX);
        return appointmentRepository.findByAppointmentDateBetween(start, end);
    }

    /** All doctors (used in booking dropdown) */
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }
}
