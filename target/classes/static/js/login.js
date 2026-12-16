$(document).ready(function () {
    // ==========================================
    // LOGIN USER
    // ==========================================
    $("#loginForm").submit(function (e) {
        e.preventDefault();

        $.ajax({
            url: "/api/auth/login",
            type: "POST",
            contentType: "application/json",

            data: JSON.stringify({
                email: $("#email").val().trim(),
                password: $("#password").val()
            }),

            success: function (result) {
                const redirect =
                    new URLSearchParams(window.location.search)
                        .get("redirect");

                if (redirect && redirect.startsWith("/")
                    && !redirect.startsWith("//")
                    && !redirect.includes("\\")) {
                    window.location.href = redirect;
                } else {
                    window.location.href = "/index";
                }
            },

            error: function (xhr) {
                $("#message").text(
                    xhr.responseJSON?.message ||
                    "Invalid email or password."
                );
            }
        });
    });

});