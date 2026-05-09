package com.opd.service;

import com.opd.model.Patient;
import com.opd.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * PatientService — projectapi layer for Patient business logic
 */
@Service
@RequiredArgsConstructor
public class PatientService {

    private final PatientRepository patientRepository;

    /** Register a new patient */
    public Patient registerPatient(Patient patient) {
        return patientRepository.save(patient);
    }

    /** Retrieve all patients */
    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    /**
     * Search patients by name or phone.
     * Returns all if query is blank.
     */
    public List<Patient> searchPatients(String query) {
        if (query == null || query.isBlank()) {
            return patientRepository.findAll();
        }
        return patientRepository.searchByNameOrPhone(query);
    }

    /** Get single patient by ID */
    public Patient getPatientById(Long id) {
        return patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + id));
    }
}
