import { html } from "lit";

export default {
  title: "Form/Native Validation",
  parameters: { layout: "fullscreen" }
};

const ConstraintValidationTemplate = args => {
  return html`
    <div class="sgds-container sgds:py-layout-md">
      <div class="sgds-grid sgds:gap-layout-md">
        <form
          id="validation-form_constraint-validation"
          class="sgds-col-4 sgds-col-sm-8 sgds-col-md-8 sgds-col-lg-center-8 sgds-col-xl-center-8 sgds-col-2-xl-center-8"
        >
          <div class="sgds:flex sgds:flex-col sgds:gap-layout-lg">
            <div class="sgds:flex sgds:flex-col sgds:gap-layout-md">
              <h5
                class="sgds:text-subtitle-lg sgds:font-semibold sgds:leading-xs sgds:tracking-normal sgds:text-heading-default sgds:mb-0"
              >
                Constraint Validation
              </h5>
              <div>
                <sgds-input
                  label="First Name"
                  hinttext="type Sarah"
                  name="firstName"
                  required
                  hasFeedback="both"
                  placeholder="Placeholder"
                  pattern="Sarah"
                >
                </sgds-input>
              </div>
              <div>
                <sgds-datepicker
                  required
                  hasFeedback="both"
                  name="appointmentDate"
                  label="Appointment date"
                ></sgds-datepicker>
              </div>
              <div>
                <sgds-select
                  required
                  hasFeedback="both"
                  name="favouriteAnimal"
                  label="Favourite animal"
                  menuList='[
                    { "label": "Aligator", "value": "1" },
                    { "label": "Bear", "value": "2" },
                    { "label": "Cat", "value": "3" },
                    { "label": "Dog", "value": "4" },
                    { "label": "Elephant", "value": "5" },
                    { "label": "Frog", "value": "6" },
                    { "label": "Goose", "value": "7" },
                    { "label": "Hen", "value": "8" }
                  ]'
                ></sgds-select>
              </div>
              <div>
                <sgds-combo-box
                  required
                  hasFeedback="both"
                  name="countryOfBirth"
                  label="Country of birth"
                  menuList='[
                    { "label": "Singapore", "value": "1" },
                    { "label": "Thailand", "value": "2" },
                    { "label": "Malaysia", "value": "3" },
                    { "label": "Philippines", "value": "4" },
                    { "label": "Japan", "value": "5" },
                    { "label": "Laos", "value": "6" },
                    { "label": "Vietnam", "value": "7" },
                    { "label": "China", "value": "8" }
                  ]'
                  placeholder="Choose a country"
                ></sgds-combo-box>
              </div>
              <div>
                <sgds-quantity-toggle
                  label="Number of dependents"
                  name="dependentCount"
                  min="1"
                  max="10"
                  hinttext="Input number 1 to 10 only"
                  hasFeedback="both"
                ></sgds-quantity-toggle>
              </div>
              <div>
                <sgds-checkbox-group
                  hasFeedback="both"
                  hintText="Check at least one option"
                  required
                  label="Food preference"
                  name="food"
                >
                  <sgds-checkbox value="vegetarian">vegetarian</sgds-checkbox>
                  <sgds-checkbox value="halal">halal</sgds-checkbox>
                  <sgds-checkbox value="na">no preference</sgds-checkbox>
                </sgds-checkbox-group>
              </div>
              <div>
                <sgds-radio-group hasFeedback="both" name="gender" required label="Gender">
                  <sgds-radio value="female">Female</sgds-radio>
                  <sgds-radio value="male">Male</sgds-radio>
                </sgds-radio-group>
              </div>
              <div>
                <sgds-tile-group
                  variant="radio"
                  label="Choose a plan"
                  hintText="Select one plan"
                  name="plan"
                  required
                  hasFeedback
                  invalidFeedback="Please select a plan"
                >
                  <sgds-tile value="basic"><span slot="title">Basic</span>For individuals</sgds-tile>
                  <sgds-tile value="standard"><span slot="title">Standard</span>For small teams</sgds-tile>
                  <sgds-tile value="premium"><span slot="title">Premium</span>For organisations</sgds-tile>
                </sgds-tile-group>
              </div>
              <div>
                <sgds-textarea
                  name="comments"
                  minlength="3"
                  required
                  hasFeedback="both"
                  resize="auto"
                  label="Comments"
                  hintText="Required to fill with minimum length of 3"
                ></sgds-textarea>
              </div>
              <div>
                <sgds-file-upload required label="Supporting documents" multiple name="documents" hasFeedback="both"
                  >File upload</sgds-file-upload
                >
              </div>
              <div>
                <sgds-otp-input
                  label="Verification code"
                  hintText="Enter the 6-digit code sent to your phone"
                  name="otp"
                  required
                  hasFeedback
                ></sgds-otp-input>
              </div>
              <div>
                <sgds-checkbox name="consentA" value="consentA" required hasFeedback="both"
                  >I consent to ...</sgds-checkbox
                >
              </div>
            </div>
            <div class="sgds:flex sgds:gap-layout-sm sgds:items-center sgds:justify-end">
              <sgds-button type="reset" variant="ghost">Reset</sgds-button>
              <sgds-button type="submit">Submit</sgds-button>
            </div>
          </div>
        </form>
      </div>
    </div>
  `;
};

export const ConstraintValidation = {
  render: ConstraintValidationTemplate.bind({}),
  name: "Constraint validation",
  args: {},
  tags: ["!dev"]
};
