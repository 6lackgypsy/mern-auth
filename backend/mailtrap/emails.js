import {
  PASSWORD_RESET_REQUEST_TEMPLATE,
  PASSWORD_RESET_SUCCESS_TEMPLATE,
  VERIFICATION_EMAIL_TEMPLATE
} from "./emailTemplates.js"
import { getMailtrapClient, sender } from "./mailtrap.config.js"

export const sendVerificationEmail = async (email, verificationToken) => {
  const recipients = [{ email }]
  const mailtrapClient = getMailtrapClient()

  try {
    const response = await mailtrapClient.send({
      from: sender,
      to: recipients,
      subject: "Verify your email",
      html: VERIFICATION_EMAIL_TEMPLATE.replace(
        "{verificationCode}",
        verificationToken
      ),
      category: "Email Verification"
    })

    console.log("Verification email sent successfully", response)
  } catch (error) {
    console.error(`Error sending verification email: ${error}`)
    throw new Error(`Error sending verification email: ${error}`)
  }
}

export const sendWelcomeEmail = async (email, name) => {
  const recipients = [{ email }]
  const mailtrapClient = getMailtrapClient()

  try {
    const response = await mailtrapClient.send({
      from: sender,
      to: recipients,
      template_uuid: "70ee945e-29db-4e0c-9ec9-6fc8d09618d7",
      template_variables: {
        name: name,
        company_info_name: "MERN Auth"
      }
    })

    console.log("Welcome email sent successfully", response)
  } catch (error) {
    console.error(`Error sending welcome email: ${error}`)
    throw new Error(`Error sending welcome email: ${error}`)
  }
}

export const sendPasswordResetEmail = async (email, resetURL) => {
  const recipients = [{ email }]
  const mailtrapClient = getMailtrapClient()

  try {
    const response = await mailtrapClient.send({
      from: sender,
      to: recipients,
      subject: "Reset Your Password",
      html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetURL),
      category: "Password Reset"
    })

    console.log("Password reset email sent successfully", response)
  } catch (error) {
    console.error(`Error sending password reset email: ${error}`)
    throw new Error(`Error sending password reset email: ${error}`)
  }
}

export const sendResetSuccessEmail = async (email) => {
  const recipients = [{ email }]
  const mailtrapClient = getMailtrapClient()

  try {
    const response = await mailtrapClient.send({
      from: sender,
      to: recipients,
      subject: "Password Reset Successful ",
      html: PASSWORD_RESET_SUCCESS_TEMPLATE,
      category: "Password Reset"
    })

    console.log("Password reset success email sent successfully", response)
  } catch (error) {
    console.error(`Error sending password reset success email: ${error}`)
    throw new Error(`Error sending password reset success  email: ${error}`)
  }
}
