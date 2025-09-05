import { NextRequest, NextResponse } from 'next/server'

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbysiKpVYYS31oqpEUxQzQXbl_n3cyFhEc982-zeXxNUm-QWXtwuiOghB0vTBj04oRry/exec'

export async function POST(request: NextRequest) {
  try {
    // Parse the request body
    const body = await request.json()
    
    // Validate required fields
    const { name, email, message } = body
    
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, and message are required' },
        { status: 400 }
      )
    }

    // Prepare data for Google Sheets
    const formData = {
      name: name.trim(),
      email: email.trim(),
      company: body.company?.trim() || '',
      phone: body.phone?.trim() || '',
      service: body.service?.trim() || '',
      budget: body.budget?.trim() || '',
      message: message.trim()
    }

    // Send data to Google Sheets
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    })

    if (!response.ok) {
      throw new Error(`Google Sheets API error: ${response.status}`)
    }

    const result = await response.json()

    if (result.error) {
      throw new Error(result.error)
    }

    // Return success response
    return NextResponse.json(
      { 
        success: true, 
        message: 'Form submitted successfully! We\'ll get back to you soon.' 
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Contact form error:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to submit form. Please try again or contact us directly.',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// Handle GET requests (optional - for testing)
export async function GET() {
  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'GET',
    })

    if (!response.ok) {
      throw new Error(`Google Sheets API error: ${response.status}`)
    }

    const data = await response.json()
    
    return NextResponse.json(
      { 
        success: true, 
        message: 'Google Sheets connection successful',
        data: data 
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Google Sheets test error:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to connect to Google Sheets',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
