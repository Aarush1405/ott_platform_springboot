
package com.ott.ott_platform.controller;

import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@Controller
public class WatchController {

	@GetMapping("/watch/{slug}")
	public String watchMovie(
	        @PathVariable String slug,
	        HttpSession session) {

	    System.out.println("WATCH CONTROLLER HIT");
	    System.out.println("SESSION ID: " + session.getId());
	    System.out.println("USER ID: " + session.getAttribute("userId"));

	    if (session.getAttribute("userId") == null) {
	        System.out.println("NOT LOGGED IN - REDIRECTING");

	        return "redirect:/html/login.html?redirect=/watch/" + slug;
	    }

	    System.out.println("USER LOGGED IN - OPENING DETAILS");

	    return "forward:/html/movie_details.html";
	}
}
