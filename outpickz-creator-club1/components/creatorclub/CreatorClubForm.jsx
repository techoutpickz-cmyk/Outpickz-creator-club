// CreatorClub.jsx
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Check, Clock, Mail } from "lucide-react";
import "./CreatorClubForm.css";

export default function CreatorClubForm({ showModal, setShowModal }) {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
    const [step, setStep] = useState(1);


    useEffect(() => {
        if (showModal) {
            document.body.classList.add("occ-modal-open");
        } else {
            document.body.classList.remove("occ-modal-open");
        }

        return () => document.body.classList.remove("occ-modal-open");
    }, [showModal]);


    // Guarantees a freshly-entered step never shows leftover validation
    // errors from a previous step/submit attempt. Errors on the current
    // step can only reappear from an explicit Next/Submit click after this.
    useEffect(() => {
        setFieldErrors({});
        setHasAttemptedSubmit(false);
    }, [step]);



    const nicheOptions = [
        "Technology",
        "Beauty",
        "Fashion",
        "Lifestyle",
        "Travel",
        "Food",
        "Fitness",
        "Home",
        "Gaming",
        "Other",
    ];


    const initialState = {
        full_name: "",
        phone_number: "",
        email: "",
        full_address: "",
        instagram_profile: "",
        followers: "",
        content_niche: [],
        shoots_and_edits_own_content: "",
        content_delivery_time: "",
        average_reel_views: "",
        audience_location: "",
        why_join: "",
        barter_collaboration: "",
    };

    const [formData, setFormData] = useState(initialState);

    // fields that must only ever contain digits
    const numericOnlyFields = ["phone_number"];

    const handleChange = (e) => {
        const { name } = e.target;
        let { value } = e.target;

        if (numericOnlyFields.includes(name)) {
            // strip anything that isn't a digit as the user types
            value = value.replace(/\D/g, "");

            if (name === "phone_number") {
                value = value.slice(0, 10);
            }
        }

        setFormData((prev) => ({ ...prev, [name]: value }));

        // clear this field's error as soon as the user edits it
        if (fieldErrors[name]) {
            setFieldErrors((prev) => {
                const next = { ...prev };
                delete next[name];
                return next;
            });
        }
    };


    // Scrolls to (and focuses) the first invalid field on the current step
    const scrollToFirstError = (errors) => {
        const order = {
            1: ["full_name", "phone_number", "email", "full_address"],

            2: [
                "instagram_profile",
                "followers",
                "average_reel_views",
            ],

            3: [
                "content_niche",
                "shoots_and_edits_own_content",
                "content_delivery_time",
            ],

            4: [
                "audience_location",
                "barter_collaboration",
                "why_join",
            ],
        };

        const fieldsForStep = order[step] || [];
        const firstErrorField = fieldsForStep.find((f) => errors[f]);

        if (!firstErrorField) return;

        // small timeout lets the error message render before we measure position
        setTimeout(() => {
            const el = document.querySelector(
                `[name="${firstErrorField}"], #${firstErrorField}`
            );

            if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "center" });
                if (typeof el.focus === "function") {
                    el.focus({ preventScroll: true });
                }
            }
        }, 50);
    };


    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const URL_REGEX = /^https?:\/\/.+\..+/i;

    const validateStep = (currentStep) => {
        const errors = {};

        if (currentStep === 1) {
            if (!formData.full_name) {
                errors.full_name = "Full name is required.";
            } else if (formData.full_name.trim().length < 2) {
                errors.full_name = "Please enter a valid name.";
            }

            if (!formData.phone_number) {
                errors.phone_number = "Phone number is required.";
            } else if (!/^\d{10}$/.test(formData.phone_number)) {
                errors.phone_number = "Phone number must be exactly 10 digits.";
            }

            if (!formData.email) {
                errors.email = "Email address is required.";
            } else if (!EMAIL_REGEX.test(formData.email.trim())) {
                errors.email = "Please enter a valid email address.";
            }

            if (!formData.full_address) errors.full_address = "Full address is required.";
        }

        if (currentStep === 2) {
            if (!formData.instagram_profile) {
                errors.instagram_profile = "Instagram profile is required.";
            } else if (!URL_REGEX.test(formData.instagram_profile.trim())) {
                errors.instagram_profile = "Please enter a valid profile URL (e.g. https://instagram.com/username).";
            }

            if (!formData.followers.trim()) {
                errors.followers = "Followers count is required.";
            }

            if (!formData.average_reel_views.trim()) {
                errors.average_reel_views = "Average reel views is required.";
            }
        }

        if (currentStep === 3) {

            if (formData.content_niche.length === 0)
                errors.content_niche = "Select at least one content niche.";

            if (!formData.shoots_and_edits_own_content)
                errors.shoots_and_edits_own_content =
                    "Please select an option.";

            if (!formData.content_delivery_time)
                errors.content_delivery_time =
                    "Please select a delivery time.";
        }

        if (currentStep === 4) {
            if (!formData.audience_location)
                errors.audience_location =
                    "Audience location is required.";

            if (!formData.barter_collaboration)
                errors.barter_collaboration =
                    "Please select an option.";

            if (!formData.why_join)
                errors.why_join =
                    "Please tell us why you want to join.";
        }

        return errors;
    };


    const nextStep = () => {

        const errors = validateStep(step);

        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            setError("");
            scrollToFirstError(errors);
            return;
        }

        setError("");
        setFieldErrors({});
        setStep(step + 1);

    };

    const previousStep = () => {

        setError("");
        setFieldErrors({});
        setStep(step - 1);

    }



    const handleNicheChange = (e) => {
        const { value, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            content_niche: checked
                ? [...prev.content_niche, value]
                : prev.content_niche.filter((item) => item !== value),
        }));

        if (fieldErrors.content_niche) {
            setFieldErrors((prev) => {
                const next = { ...prev };
                delete next.content_niche;
                return next;
            });
        }
    };

    const handleSubmit = async (e) => {
        if (loading || step !== 4) return;
        e?.preventDefault?.();
        setHasAttemptedSubmit(true);

        const errors = validateStep(4);

        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            scrollToFirstError(errors);
            return;
        }

        setLoading(true);
        setError("");

        try {
            const payload = {
                ...formData,
                content_niche: formData.content_niche.join(", "),
            };

            await axios.post(
                "https://outpickz.com/api/creator-club/apply/",
                payload
            );

            setSuccess(true);
            setFormData(initialState);
            setFieldErrors({});
        }
        catch (err) {
            console.log(err.response?.data);

            const data = err.response?.data;

            if (data?.non_field_errors?.length) {
                setError(data.non_field_errors[0]);
            } else if (data && typeof data === "object") {
                const firstKey = Object.keys(data)[0];
                const firstError = data[firstKey];

                setError(Array.isArray(firstError) ? firstError[0] : firstError);
            } else {
                setError("Something went wrong. Please try again.");
            }
        }
        finally {
            setLoading(false);
        }
    };

    return (
      <>
        {showModal && (
          <div
            className="occ-overlay"
            onClick={() => {
              setShowModal(false);
              setSuccess(false);
              setError("");
              setFieldErrors({});
              setStep(1);
            }}
          >
            <div
              className="occ-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Outpickz Creator Club"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="occ-header occ-club-header">
                <h5>Outpickz Creator Club</h5>

                <button
                  className="occ-close"
                  type="button"
                  aria-label="Close application"
                  onClick={() => {
                    setShowModal(false);
                    setSuccess(false);
                    setError("");
                    setFieldErrors({});
                    setStep(1);
                  }}
                >
                  &times;
                </button>
              </div>

              {!success && (
                <div className="occ-progress-wrap">
                  <div className="occ-progress">
                    <div
                      className="occ-progress-bar"
                      style={{
                        width: `${(step / 4) * 100}%`,
                        background: "#c96274",
                      }}
                    />
                  </div>

                  {/* <div className="occ-actions ">
                                    <small>Step {step} of 4</small>
                                </div> */}
                </div>
              )}

              <div className="occ-body">
                {success ? (
                  <div className="occ-success-wrap">
                    <div className="occ-success-icon">
                      <Check />
                    </div>

                    <h3 className="occ-success-title">
                      Application Submitted !
                    </h3>

                    <p className="occ-success-subtitle">
                      Thank you for applying to the <br />
                      <strong> Outpickz Creator Club.</strong>
                    </p>

                    <div className="occ-success-card">
                      <div className="occ-success-row">
                        <Clock />

                        <div>
                          <h6>Application Under Review</h6>

                          <p>
                            Our team will carefully review your application.
                          </p>
                        </div>
                      </div>

                      <div className="occ-success-row">
                        <Mail />

                        <div>
                          <h6>Stay Connected</h6>

                          <p>We'll reach out to you shortly if Selected.</p>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setShowModal(false);
                        setSuccess(false);
                        setStep(1);
                      }}
                      className="occ-btn "
                    >
                      Ok Done !
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    onKeyDown={(e) => {
                      // Prevent native implicit submit when pressing Enter
                      // inside a text input. Submission should only ever
                      // happen via an explicit click on the Submit button.
                      if (e.key === "Enter" && e.target.tagName === "INPUT") {
                        e.preventDefault();
                      }
                    }}
                    noValidate
                  >
                    {error && <div className="occ-alert ">{error}</div>}

                    <div className="occ-grid ">
                      {step === 1 && (
                        <>
                          <div className="occ-half">
                            <h6>
                              Full Name <span className="occ-required">*</span>
                            </h6>
                            <input
                              className={` occ-input ${fieldErrors.full_name ? "occ-invalid" : ""}`}
                              name="full_name"
                              value={formData.full_name}
                              onChange={handleChange}
                            />
                            {fieldErrors.full_name && (
                              <div className="occ-error ">
                                {fieldErrors.full_name}
                              </div>
                            )}
                          </div>

                          <div className="occ-half">
                            <h6>
                              Phone Number{" "}
                              <span className="occ-required">*</span>
                            </h6>
                            <input
                              className={` occ-input ${fieldErrors.phone_number ? "occ-invalid" : ""}`}
                              name="phone_number"
                              inputMode="numeric"
                              maxLength={10}
                              value={formData.phone_number}
                              onChange={handleChange}
                            />
                            {fieldErrors.phone_number && (
                              <div className="occ-error ">
                                {fieldErrors.phone_number}
                              </div>
                            )}
                          </div>

                          <div className="occ-half">
                            <h6>
                              Email Address{" "}
                              <span className="occ-required">*</span>
                            </h6>
                            <input
                              type="email"
                              className={` occ-input ${fieldErrors.email ? "occ-invalid" : ""}`}
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                            />
                            {fieldErrors.email && (
                              <div className="occ-error ">
                                {fieldErrors.email}
                              </div>
                            )}
                          </div>

                          <div className="occ-full">
                            <h6>
                              Full Address{" "}
                              <span className="occ-required">*</span>
                            </h6>
                            <textarea
                              className={` occ-input ${fieldErrors.full_address ? "occ-invalid" : ""}`}
                              rows="3"
                              name="full_address"
                              value={formData.full_address}
                              onChange={handleChange}
                            />
                            {fieldErrors.full_address && (
                              <div className="occ-error ">
                                {fieldErrors.full_address}
                              </div>
                            )}
                          </div>
                        </>
                      )}

                      {step === 2 && (
                        <>
                          <div className="occ-half">
                            <h6>
                              Instagram Profile (Link){" "}
                              <span className="occ-required">*</span>
                            </h6>
                            <input
                              type="url"
                              className={` occ-input ${fieldErrors.instagram_profile ? "occ-invalid" : ""}`}
                              name="instagram_profile"
                              value={formData.instagram_profile}
                              onChange={handleChange}
                              placeholder="https://www.instagram.com/...."
                            />
                            {fieldErrors.instagram_profile && (
                              <div className="occ-error ">
                                {fieldErrors.instagram_profile}
                              </div>
                            )}
                          </div>

                          <div className="occ-half">
                            <h6>
                              Followers <span className="occ-required">*</span>
                            </h6>
                            <input
                              type="text"
                              className={` occ-input ${fieldErrors.followers ? "occ-invalid" : ""}`}
                              name="followers"
                              value={formData.followers}
                              onChange={handleChange}
                              placeholder="5K, 10K+, 100K, 1M ...."
                            />
                            {fieldErrors.followers && (
                              <div className="occ-error ">
                                {fieldErrors.followers}
                              </div>
                            )}
                          </div>

                          <div className="occ-half">
                            <h6>
                              Average Reel Views{" "}
                              <span className="occ-required">*</span>
                            </h6>
                            <input
                              type="text"
                              className={` occ-input ${fieldErrors.average_reel_views ? "occ-invalid" : ""}`}
                              name="average_reel_views"
                              value={formData.average_reel_views}
                              onChange={handleChange}
                              placeholder="10K, 50K+, 5k-10k, 100k ..."
                            />
                            {fieldErrors.average_reel_views && (
                              <div className="occ-error ">
                                {fieldErrors.average_reel_views}
                              </div>
                            )}
                          </div>
                        </>
                      )}

                      {step === 3 && (
                        <>
                          <div
                            className="occ-full"
                            name="content_niche"
                            id="content_niche"
                          >
                            <h6>
                              Content Niche{" "}
                              <span className="occ-required">*</span>
                            </h6>

                            <div className="occ-grid ">
                              {nicheOptions.map((niche) => (
                                <div className="occ-third  " key={niche}>
                                  <div className="occ-check">
                                    <input
                                      className="occ-check-input"
                                      type="checkbox"
                                      id={niche}
                                      value={niche}
                                      checked={formData.content_niche.includes(
                                        niche,
                                      )}
                                      onChange={handleNicheChange}
                                    />

                                    <label
                                      className="occ-check-label"
                                      htmlFor={niche}
                                    >
                                      {niche}
                                    </label>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {fieldErrors.content_niche && (
                              <div className="occ-error ">
                                {fieldErrors.content_niche}
                              </div>
                            )}
                          </div>

                          <div className="occ-half">
                            <h6>
                              Shoot & Edit Own Content?{" "}
                              <span className="occ-required">*</span>
                            </h6>
                            <select
                              className={` occ-input ${fieldErrors.shoots_and_edits_own_content ? "occ-invalid" : ""}`}
                              name="shoots_and_edits_own_content"
                              value={formData.shoots_and_edits_own_content}
                              onChange={handleChange}
                            >
                              <option value="">Select</option>
                              <option>Yes</option>
                              <option>No</option>
                            </select>
                            {fieldErrors.shoots_and_edits_own_content && (
                              <div className="occ-error ">
                                {fieldErrors.shoots_and_edits_own_content}
                              </div>
                            )}
                          </div>

                          <div className="occ-half">
                            <h6>
                              Delivery Time{" "}
                              <span className="occ-required">*</span>
                            </h6>
                            <select
                              className={` occ-input ${fieldErrors.content_delivery_time ? "occ-invalid" : ""}`}
                              name="content_delivery_time"
                              value={formData.content_delivery_time}
                              onChange={handleChange}
                            >
                              <option value="">Select</option>
                              <option>Within 24 Hours</option>
                              <option>2-3 Days</option>
                              <option>4-7 Days</option>
                              <option>More than a Week</option>
                            </select>
                            {fieldErrors.content_delivery_time && (
                              <div className="occ-error ">
                                {fieldErrors.content_delivery_time}
                              </div>
                            )}
                          </div>
                        </>
                      )}

                      {step === 4 && (
                        <>
                          <div className="occ-half">
                            <h6>
                              Audience Location{" "}
                              <span className="occ-required">*</span>
                            </h6>
                            <input
                              className={` occ-input ${
                                fieldErrors.audience_location
                                  ? "occ-invalid"
                                  : ""
                              }`}
                              name="audience_location"
                              value={formData.audience_location}
                              onChange={handleChange}
                            />
                            {fieldErrors.audience_location && (
                              <div className="occ-error ">
                                {fieldErrors.audience_location}
                              </div>
                            )}
                          </div>

                          <div className="occ-half">
                            <h6>
                              Are you ok with Barter Collaboration ?{" "}
                              <span className="occ-required">*</span>
                            </h6>
                            <select
                              className={` occ-input ${
                                fieldErrors.barter_collaboration
                                  ? "occ-invalid"
                                  : ""
                              }`}
                              name="barter_collaboration"
                              value={formData.barter_collaboration}
                              onChange={handleChange}
                            >
                              <option value="">Select</option>
                              <option>Yes</option>
                              <option>No</option>
                            </select>

                            {fieldErrors.barter_collaboration && (
                              <div className="occ-error ">
                                {fieldErrors.barter_collaboration}
                              </div>
                            )}
                          </div>

                          <div className="occ-full">
                            <h6>
                              Why do you want to join?{" "}
                              <span className="occ-required">*</span>
                            </h6>

                            <textarea
                              className={` occ-input ${
                                fieldErrors.why_join ? "occ-invalid" : ""
                              }`}
                              rows="4"
                              name="why_join"
                              value={formData.why_join}
                              onChange={handleChange}
                            />

                            {fieldErrors.why_join && (
                              <div className="occ-error ">
                                {fieldErrors.why_join}
                              </div>
                            )}
                          </div>
                        </>
                      )}

                      <div className="occ-full occ-top">
                        <div className="occ-actions ">
                          {step > 1 ? (
                            <button
                              type="button"
                              className="occ-back "
                              onClick={previousStep}
                            >
                              ← Back
                            </button>
                          ) : (
                            <div></div>
                          )}

                          {step < 4 ? (
                            <button
                              type="button"
                              className="occ-btn"
                              onClick={nextStep}
                            >
                              Next →
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="occ-btn"
                              disabled={loading}
                              onClick={handleSubmit}
                            >
                              {loading ? "Submitting..." : "Submit Application"}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </>
    );
}