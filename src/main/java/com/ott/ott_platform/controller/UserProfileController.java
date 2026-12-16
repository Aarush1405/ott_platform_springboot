
package com.ott.ott_platform.controller;

import java.util.Map;
import java.util.Arrays;

import jakarta.servlet.http.HttpSession;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.ott.ott_platform.entity.Users;
import com.ott.ott_platform.repository.UserRepository;

@RestController
@RequestMapping("/api/user")
public class UserProfileController {

    private UserRepository userRepository;
    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public UserProfileController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(HttpSession session) {

        Long id = (Long) session.getAttribute("userId");

        if (id == null) {
            return ResponseEntity.status(401).body("Please login first");
        }

        Users user = userRepository.findById(id).orElse(null);

        if (user == null) {
            return ResponseEntity.status(404).body("User not found");
        }

        return ResponseEntity.ok(Map.of(
            "name", user.getName(),
            "email", user.getEmail(),
            "gender", user.getGender() == null ? "" : user.getGender()
        ));
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(
            @RequestBody Map<String, String> data,
            HttpSession session) {

        Long id = (Long) session.getAttribute("userId");

        if (id == null) {
            return ResponseEntity.status(401).body("Please login first");
        }

        Users user = userRepository.findById(id).orElse(null);

        if (user == null) {
            return ResponseEntity.status(404).body("User not found");
        }

        String name = data.get("name");
        String gender = data.get("gender");

        if (name == null || name.trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Enter name");
        }

        if (!Arrays.asList("Male", "Female", "Other").contains(gender)) {
            return ResponseEntity.badRequest().body("Select gender");
        }

        user.setName(name);
        user.setGender(gender);

        userRepository.save(user);

        session.setAttribute("userName", name);

        return ResponseEntity.ok("Profile updated successfully");
    }

    @PutMapping("/change-password")
    public ResponseEntity<?> changePassword(
            @RequestBody Map<String, String> data,
            HttpSession session) {

        Long id = (Long) session.getAttribute("userId");

        if (id == null) {
            return ResponseEntity.status(401).body("Please login first");
        }

        Users user = userRepository.findById(id).orElse(null);

        if (user == null) {
            return ResponseEntity.status(404).body("User not found");
        }

        String current = data.get("currentPassword");
        String newPassword = data.get("newPassword");
        String confirm = data.get("confirmPassword");

        if (current == null || newPassword == null || confirm == null) {
            return ResponseEntity.badRequest().body("Fill all fields");
        }

        if (!encoder.matches(current, user.getPassword())) {
            return ResponseEntity.badRequest().body("Wrong current password");
        }

        if (newPassword.length() < 8) {
            return ResponseEntity.badRequest().body("Minimum 8 characters required");
        }

        if (!newPassword.equals(confirm)) {
            return ResponseEntity.badRequest().body("Password does not match");
        }

        user.setPassword(encoder.encode(newPassword));
        userRepository.save(user);

        return ResponseEntity.ok("Password changed successfully");
    }
}
