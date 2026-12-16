
$(document).ready(function () {
	
	$("#header").load("/html/header.html", function (response, status, xhr) {

		        if (status === "error") {
		            console.error("Footer loading failed:", xhr.status);
		        }

		    });
	    $("#footer").load("/html/footer.html", function (response, status, xhr) {

	        if (status === "error") {
	            console.error("Footer loading failed:", xhr.status);
	        }

	    });

    // ==========================================
    // SEND OTP
    // ==========================================
    $("#forgotForm").submit(function (e) {
        e.preventDefault();
        $("#submitBtn").hide();
        $("#spinner").show();
        $.ajax({
            url: "/api/auth/forgot-password",
            type: "POST",
            data: {
                email: $("#email").val()
            },
            success: function (response) {
                $("#message").text(response);

                if (response.includes("OTP sent")) {
                    sessionStorage.setItem(
                        "resetEmail",
                        $("#email").val()
                    );

                    window.location.href = "/verify-otp";
                }
            },
            error: function () {
                $("#message").text("Unable to send OTP. Try again.");
            }
        });
    });

    // ==========================================
    // VERIFY OTP
    // ==========================================
    $("#otpForm").submit(function (e) {
        e.preventDefault();
        $("#submitBtn").hide();
        $("#spinner").show();
        $.ajax({
            url: "/api/auth/verify-otp",
            type: "POST",
            data: {
                enteredOtp: $("#otp").val()
            },
            success: function (response) {
                $("#message").text(response);

                if (response.includes("Password sent")) {
                    setTimeout(function () {
                        window.location.href = "/login";
                    }, 2000);
                }
            },
            error: function () {
                $("#message").text("Invalid OTP or server error.");
            }
        });
    });

});
