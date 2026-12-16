$(document).ready(function () {
         $("#signupForm").submit(function (e) {
             e.preventDefault();

             $.ajax({
                 url: "/api/auth/signup",
                 type: "POST",
                 contentType: "application/json",
                 data: JSON.stringify({
                     name: $("#name").val().trim(),
                     email: $("#email").val().trim(),
                     password: $("#password").val()
                 }),
                 success: function (result) {
                     $("#message").text(result.message || "Signup successful! Redirecting to login...");
                     setTimeout(function () {
                         window.location.href = "/index";
                     }, 2000);
                 },
                 error: function (xhr) {
                     $("#message").text(
                         xhr.responseJSON?.message || "Signup failed"
                     );
                 }
             });
         });
     });