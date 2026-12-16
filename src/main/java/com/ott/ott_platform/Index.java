
package com.ott.ott_platform;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class Index {

    @GetMapping("/index")
    public String indexPage() {
    	
        return "forward:/html/index.html";
    }
}
