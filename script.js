// script.js
$(function () {
    $("#registrationForm").on("submit", function (e) {
        let isValid = true;

        function setError($input, message) {
            const $group = $input.closest(".form-group, .checkbox-group");
            $group.find(".error-msg").text(message);
            if (!$input.is(":checkbox") && !$input.is(":radio")) {
                $input.addClass("error");
            }
        }

        function clearError($input) {
            const $group = $input.closest(".form-group, .checkbox-group");
            $group.find(".error-msg").text("");
            if (!$input.is(":checkbox") && !$input.is(":radio")) {
                $input.removeClass("error");
            }
        }

        // Clear old errors
        $(this).find(".error-msg").text("");
        $(this).find(".error").removeClass("error");

        const fullName = $("#fullName");
        const email = $("#email");
        const phone = $("#phone");
        const dob = $("#dob");
        const gender = $("input[name='gender']");
        const course = $("#course");
        const address = $("#address");
        const city = $("#city");
        const state = $("#state");
        const pincode = $("#pincode");
        const agree = $("#agree");

        // Full Name
        if ($.trim(fullName.val()) === "") {
            setError(fullName, "Full name is required.");
            isValid = false;
        } else {
            clearError(fullName);
        }

        // Email
        const emailVal = $.trim(email.val());
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailVal === "") {
            setError(email, "Email is required.");
            isValid = false;
        } else if (!emailRegex.test(emailVal)) {
            setError(email, "Please enter a valid email address.");
            isValid = false;
        } else {
            clearError(email);
        }

        // Phone
        const phoneVal = $.trim(phone.val());
        const phoneRegex = /^[6-9]\d{9}$/;
        if (phoneVal === "") {
            setError(phone, "Mobile number is required.");
            isValid = false;
        } else if (!phoneRegex.test(phoneVal)) {
            setError(phone, "Enter a valid 10-digit mobile number.");
            isValid = false;
        } else {
            clearError(phone);
        }

        // DOB
        if (dob.val() === "") {
            setError(dob, "Date of birth is required.");
            isValid = false;
        } else {
            clearError(dob);
        }

        // Gender
        if (gender.filter(":checked").length === 0) {
            setError(gender.first(), "Please select gender.");
            isValid = false;
        } else {
            clearError(gender.first());
        }

        // Course
        if (course.val() === "") {
            setError(course, "Please select a course.");
            isValid = false;
        } else {
            clearError(course);
        }

        // Address
        if ($.trim(address.val()) === "") {
            setError(address, "Address is required.");
            isValid = false;
        } else {
            clearError(address);
        }

        // City
        if ($.trim(city.val()) === "") {
            setError(city, "City is required.");
            isValid = false;
        } else {
            clearError(city);
        }

        // State
        if ($.trim(state.val()) === "") {
            setError(state, "State is required.");
            isValid = false;
        } else {
            clearError(state);
        }

        // Pincode
        const pinVal = $.trim(pincode.val());
        const pinRegex = /^\d{6}$/;
        if (pinVal === "") {
            setError(pincode, "Pincode is required.");
            isValid = false;
        } else if (!pinRegex.test(pinVal)) {
            setError(pincode, "Pincode must be 6 digits.");
            isValid = false;
        } else {
            clearError(pincode);
        }

        // Agree
        if (!agree.is(":checked")) {
            setError(agree, "You must confirm the information.");
            isValid = false;
        } else {
            clearError(agree);
        }

        if (!isValid) {
            e.preventDefault();
            // Scroll to first error
            const $firstError = $(".error-msg").filter(function () {
                return $(this).text().trim() !== "";
            }).first();
            if ($firstError.length) {
                $("html, body").animate({
                    scrollTop: $firstError.offset().top - 80
                }, 300);
            }
        }
    });
});
