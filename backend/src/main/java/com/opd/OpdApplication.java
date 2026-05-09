package com.opd;

import com.opd.model.Doctor;
import com.opd.repository.DoctorRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class OpdApplication {

    public static void main(String[] args) {
        SpringApplication.run(OpdApplication.class, args);
    }

    // Seed doctors on startup if table is empty
    @Bean
    CommandLineRunner seedData(DoctorRepository doctorRepository) {
        return args -> {
            if (doctorRepository.count() == 0) {
                doctorRepository.save(Doctor.builder().name("Dr. Rajesh Kumar").specialization("General Medicine").build());
                doctorRepository.save(Doctor.builder().name("Dr. Priya Sharma").specialization("Cardiology").build());
                doctorRepository.save(Doctor.builder().name("Dr. Anil Mehta").specialization("Orthopedics").build());
                doctorRepository.save(Doctor.builder().name("Dr. Sunita Rao").specialization("Pediatrics").build());
                System.out.println("✅ Doctor seed data loaded.");
            }
        };
    }
}
