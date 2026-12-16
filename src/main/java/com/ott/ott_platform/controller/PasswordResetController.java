package com.ott.ott_platform.controller;

import java.security.SecureRandom;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ott.ott_platform.entity.Users;
import com.ott.ott_platform.repository.UserRepository;
import com.ott.ott_platform.services.EmailService;

@RestController
@RequestMapping("/api/auth")
public class PasswordResetController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    private String otp;
    private String userEmail;

    @PostMapping("/forgot-password")
    public String forgotPassword(@RequestParam String email) {

        if (userRepository.findByEmail(email).isEmpty()) {
            return "Email not registered";
        }

        userEmail = email;

        otp = String.valueOf(
                new SecureRandom().nextInt(900000) + 100000);

        emailService.sendEmail(
                email,
                "OTT Password Reset OTP",
                "Your OTP is: " + otp);

        return "OTP sent to your email";
    }

    @PostMapping("/verify-otp")
    public String verifyOtp(@RequestParam String enteredOtp) {

        if (otp == null || !otp.equals(enteredOtp)) {
            return "Invalid OTP";
        }

        Users user = userRepository.findByEmail(userEmail)
                .orElseThrow();

        String newPassword = UUID.randomUUID()
                .toString().substring(0, 10);

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        emailService.sendEmail(
                userEmail,
                "OTT Temporary Password",
                "Your temporary password is: " + newPassword);

        otp = null;
        userEmail = null;

        return "Password sent to your email";
    }
}