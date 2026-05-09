package com.opd.resource;

import com.opd.model.Patient;
import com.opd.service.PatientService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * PatientResource — projectresource (REST Controller)
 * Base URL: /api/patients
 */
@RestController
@RequestMapping("/api/patients")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class PatientResource {

    private final PatientService patientService;

    /** POST /api/patients — Register a new patient */
    @PostMapping
    public ResponseEntity<Patient> registerPatient(@RequestBody Patient patient) {
        return ResponseEntity.ok(patientService.registerPatient(patient));
    }

    /** GET /api/patients — List all patients */
    @GetMapping
    public ResponseEntity<List<Patient>> getAllPatients() {
        return ResponseEntity.ok(patientService.getAllPatients());
    }

    /**
     * GET /api/patients/search?q=xyz
     * Search by name or phone number
     */
    @GetMapping("/search")
    public ResponseEntity<List<Patient>> searchPatients(
            @RequestParam(name = "q", defaultValue = "") String query) {
        return ResponseEntity.ok(patientService.searchPatients(query));
    }

    /** GET /api/patients/{id} — Get patient by ID */
    @GetMapping("/{id}")
    public ResponseEntity<Patient> getPatientById(@PathVariable Long id) {
        return ResponseEntity.ok(patientService.getPatientById(id));
    }
}
