package com.ott.ott_platform.controller;

import java.util.Map;

import jakarta.servlet.http.HttpSession;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.ott.ott_platform.entity.Users;
import com.ott.ott_platform.repository.UserRepository;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

        private final UserRepository userRepository;
        private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        public AuthController(UserRepository userRepository) {
                this.userRepository = userRepository;
        }

        @PostMapping("/signup")
        public ResponseEntity<?> signup(
                        @RequestBody Map<String, String> data,
                        HttpSession session) {

                String name = data.get("name");
                String email = data.get("email");
                String password = data.get("password");

                if (name == null || email == null || password == null
                                || name.isBlank() || email.isBlank()
                                || password.length() < 8) {
                        return ResponseEntity.badRequest().body(
                                        Map.of("message",
                                                        "Enter valid details. Password must be at least 8 characters."));
                }

                email = email.trim().toLowerCase();

                if (userRepository.findByEmail(email).isPresent()) {
                        return ResponseEntity.status(HttpStatus.CONFLICT).body(
                                        Map.of("message", "Email is already registered."));
                }

                Users user = new Users();
                user.setName(name.trim());
                user.setEmail(email);
                user.setPassword(encoder.encode(password));

                userRepository.save(user);

                session.setAttribute("userId", user.getId());
                session.setAttribute("userName", user.getName());

                return ResponseEntity.ok(
                                Map.of("message", "Account created successfully."));
        }

        @PostMapping("/login")
        public ResponseEntity<?> login(
                        @RequestBody Map<String, String> data,
                        HttpSession session) {

                String email = data.get("email");
                String password = data.get("password");

                if (email == null || password == null) {
                        return ResponseEntity.badRequest().body(
                                        Map.of("message", "Email and password are required."));
                }

                Users user = userRepository
                                .findByEmail(email.trim().toLowerCase())
                                .orElse(null);
                
               
                System.out.println("LOGIN SESSION ID: " + session.getId());
                System.out.println("LOGIN USER ID: " + session.getAttribute("userId"));

                if (user == null || !encoder.matches(
                                password, user.getPassword())) {
                        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                                        Map.of("message", "Invalid email or password."));
                }

                session.setAttribute("userId", user.getId());
                session.setAttribute("userName", user.getName());

                return ResponseEntity.ok(
                                Map.of("message", "Login successful."));
        }

        @PostMapping("/logout")
        public ResponseEntity<?> logout(HttpSession session) {
                session.invalidate();

                return ResponseEntity.ok(
                                Map.of("message", "Logged out successfully."));
        }

        @GetMapping("/me")
        public ResponseEntity<?> getCurrentUser(HttpSession session) {

                Object userName = session.getAttribute("userName");

                if (userName == null) {
                        return ResponseEntity.status(401)
                                        .body(Map.of("loggedIn", false));
                }

                return ResponseEntity.ok(
                                Map.of("loggedIn", true, "name", userName));
        }

}
