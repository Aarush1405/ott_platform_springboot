
package com.ott.ott_platform.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

import jakarta.servlet.http.HttpSession;

@Controller
public class PageController {

	@GetMapping("/login")
	public String loginPage(HttpSession session) {

	    System.out.println("USER ID: " + session.getAttribute("userId"));
	    System.out.println("USER NAME: " + session.getAttribute("userName"));

	    if (session.getAttribute("userId") != null) {
	        return "redirect:/index";
	    }

	    return "forward:/html/login.html";
	}
    @GetMapping("/signup")
    public String signupPage(HttpSession session) {
        if (session.getAttribute("userId") != null) {
            return "redirect:/index.html";
        }

        // User is not logged in
        return "forward:/html/signup.html";
    }

    @GetMapping("/forgot-password")
    public String forgotPasswordPage(HttpSession session) {
        if (session.getAttribute("userId") != null) {
            return "redirect:/index";
        }

        // User is not logged in
        return "forward:/html/forgot-password.html";
    }

    @GetMapping("/verify-otp")
    public String verifyOtpPage(HttpSession session) {
        if (session.getAttribute("userId") != null) {
            return "redirect:/index";
        }

        // User is not logged in
        return "forward:/html/verify-otp.html";
    }
    @GetMapping("/movies")
    public String moviesPage() {
        return "forward:/html/movie.html";
    }
    @GetMapping("/series")
    public String seriesPage() {
        return "forward:/html/series.html";
    }
    @GetMapping("/search")
    public String searchPage() {
        return "forward:/html/search.html";
    }
    @GetMapping("/watchlist")
    public String wishlistPage() {
        return "forward:/html/mylist.html";
    }
    @GetMapping("/profile")
    public String profile() {
        return "forward:/html/profile.html";
    }
}
