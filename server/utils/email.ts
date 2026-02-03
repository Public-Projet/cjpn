import nodemailer from 'nodemailer'
import ejs from 'ejs'
import path from 'node:path'

export const sendContactEmails = async (data: {
  name: string,
  email: string,
  subject: string,
  message: string,
  ticketNumber: string
}) => {
  const config = useRuntimeConfig()
  console.log('--- Email Sending Debug ---')
  console.log(`Ticket: ${data.ticketNumber}`)
  console.log(`Mail host: ${config.mailHost}`)
  console.log(`Mail port: ${config.mailPort}`)
  console.log(`Mail user: ${config.mailUser}`)
  console.log(`Admin email: ${config.adminEmail}`)

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: config.mailUser as string,
        pass: config.mailPass as string,
      },
      debug: true, // show debug output
      logger: true, // log information in console
      tls: {
        rejectUnauthorized: false
      }
    })

    // Verify connection configuration
    console.log('Verifying transporter connection...')
    await transporter.verify()
    console.log('Transporter connection verified successfully')

    // For Gmail, the 'from' must be the authenticated user to avoid rejection
    const fromAddress = `"CJPN - Creuset des Jeunes de Porto-Novo" <${config.mailUser}>`

    // Template paths
    const userTemplatePath = path.resolve(process.cwd(), 'server/templates/user-contact.ejs')
    const adminTemplatePath = path.resolve(process.cwd(), 'server/templates/admin-contact.ejs')

    console.log('Rendering templates...')
    const userHtml = await ejs.renderFile(userTemplatePath, data)
    const adminHtml = await ejs.renderFile(adminTemplatePath, data)
    console.log('Templates rendered successfully')

    // Send to user
    console.log(`Sending email to visitor: ${data.email}`)
    const userResult = await transporter.sendMail({
      from: fromAddress as string,
      to: data.email,
      subject: `[CJPN] Confirmation de réception : ${data.subject}`,
      html: userHtml,
    })
    console.log('Visitor email result:', userResult.messageId)

    // Send to admin
    console.log(`Sending email to admin: ${config.adminEmail}`)
    const adminResult = await transporter.sendMail({
      from: fromAddress as string,
      to: config.adminEmail as string,
      subject: `Nouveau message de contact - Ticket: ${data.ticketNumber}`,
      html: adminHtml,
    })
    console.log('Admin email result:', adminResult.messageId)
    console.log('--- Email Sending Completed ---')
  } catch (error: any) {
    console.error('--- Email Sending FAILED ---')
    console.error('Error Code:', error.code)
    console.error('Error Command:', error.command)
    console.error('Detailed Error:', error)
    throw error
  }
}

export const sendInvitationEmail = async (email: string, inviteUrl: string) => {
  const config = useRuntimeConfig()

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: config.mailUser as string,
        pass: config.mailPass as string,
      },
      tls: {
        rejectUnauthorized: false
      }
    })

    const fromAddress = `"CJPN Admin" <${config.mailUser}>`
    const templatePath = path.resolve(process.cwd(), 'server/templates/admin-invite.ejs')
    const html = await ejs.renderFile(templatePath, { inviteUrl })

    await transporter.sendMail({
      from: fromAddress as string,
      to: email,
      subject: "[CJPN] Invitation : Rejoignez l'équipe administrative",
      html: html,
    })

    console.log(`Invitation email sent to: ${email}`)
  } catch (error) {
    console.error('Failed to send invitation email:', error)
    // We don't throw here to avoid blocking the API response, 
    // but the invite remains in DB for manual copy
  }
}
