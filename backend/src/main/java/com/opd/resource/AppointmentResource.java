package com.opd.resource;

import com.opd.model.Appointment;
import com.opd.model.Doctor;
import com.opd.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * AppointmentResource — projectresource (REST Controller)
 * Base URL: /api
 */
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AppointmentResource {

    private final AppointmentService appointmentService;

    /** POST /api/appointments — Book a new appointment */
    @PostMapping("/appointments")
    public ResponseEntity<Appointment> bookAppointment(@RequestBody Map<String, Object> request) {
        return ResponseEntity.ok(appointmentService.bookAppointment(request));
    }

    /** GET /api/appointments — All appointments */
    @GetMapping("/appointments")
    public ResponseEntity<List<Appointment>> getAllAppointments() {
        return ResponseEntity.ok(appointmentService.getAllAppointments());
    }

    /** GET /api/appointments/today — Today's appointments only */
    @GetMapping("/appointments/today")
    public ResponseEntity<List<Appointment>> getTodayAppointments() {
        return ResponseEntity.ok(appointmentService.getTodayAppointments());
    }

    /** GET /api/doctors — All doctors (for booking dropdown) */
    @GetMapping("/doctors")
    public ResponseEntity<List<Doctor>> getAllDoctors() {
        return ResponseEntity.ok(appointmentService.getAllDoctors());
    }
}
