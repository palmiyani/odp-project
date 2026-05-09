package com.opd.resource;

import com.opd.model.Consultation;
import com.opd.service.ConsultationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * ConsultationResource — projectresource (REST Controller)
 * Base URL: /api/consultations
 */
@RestController
@RequestMapping("/api/consultations")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ConsultationResource {

    private final ConsultationService consultationService;

    /**
     * POST /api/consultations
     * Save vitals + notes for an appointment
     */
    @PostMapping
    public ResponseEntity<Consultation> saveConsultation(@RequestBody Map<String, Object> request) {
        return ResponseEntity.ok(consultationService.saveConsultation(request));
    }

    /**
     * PUT /api/consultations/{id}/complete
     * Mark a consultation as complete
     */
    @PutMapping("/{id}/complete")
    public ResponseEntity<Consultation> markComplete(@PathVariable Long id) {
        return ResponseEntity.ok(consultationService.markComplete(id));
    }

    /**
     * GET /api/consultations/patient/{patientId}
     * All consultations for a given patient
     */
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Consultation>> getByPatient(@PathVariable Long patientId) {
        return ResponseEntity.ok(consultationService.getConsultationsByPatient(patientId));
    }

    /** GET /api/consultations — All consultations */
    @GetMapping
    public ResponseEntity<List<Consultation>> getAllConsultations() {
        return ResponseEntity.ok(consultationService.getAllConsultations());
    }
}
