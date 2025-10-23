# AI Prompt Creator

A modern web application for creating, formatting, and exporting AI prompts with XML templates.

## Features

### 🎯 **Prompt Builder**
- **Title**: Give your prompt a descriptive name
- **System Role**: Define the AI's role and behavior
- **Main Instruction**: Describe the primary task
- **Context & Background**: Provide relevant context
- **Examples**: Include input/output examples
- **Output Format**: Specify desired output structure
- **Constraints**: List limitations and guidelines
- **Tone**: Select appropriate communication style

### 📝 **XML Formatting**
- Real-time XML preview with syntax highlighting
- Professional XML structure for AI prompts
- Automatic formatting and validation
- Clean, readable output

### 📚 **Template Library**
Pre-built templates for common use cases:
- **Creative Writing**: For content generation
- **Data Analysis**: For analytical tasks
- **Code Review**: For code analysis
- **Customer Service**: For support scenarios

### 💾 **Export Options**
- **XML Download**: Professional XML format
- **Text Download**: Plain text format
- **Copy to Clipboard**: Quick sharing

## How to Use

1. **Open the App**: Simply open `index.html` in your web browser
2. **Fill the Form**: Complete the prompt builder sections
3. **Preview XML**: See your formatted XML in real-time
4. **Choose Template**: Load a pre-built template or start from scratch
5. **Export**: Download as XML, text, or copy to clipboard

## File Structure

```
Prompt-Creator/
├── index.html          # Main application file
├── styles.css          # Modern CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Example XML Output

```xml
<?xml version="1.0" encoding="UTF-8"?>
<prompt>
  <title>Creative Writing Assistant</title>
  <system>
    <role>You are a creative writing assistant with expertise in storytelling, character development, and narrative structure.</role>
  </system>
  <instruction>
    <task>Help the user develop their creative writing project by providing guidance, suggestions, and constructive feedback.</task>
    <context>The user is working on a creative writing project and needs assistance with various aspects of storytelling.</context>
    <examples>Example: "Help me develop a compelling antagonist for my fantasy novel" or "Review my dialogue and suggest improvements"</examples>
    <output_format>Provide detailed feedback in a structured format with specific suggestions and examples.</output_format>
    <constraints>Maintain a supportive and encouraging tone. Focus on constructive criticism.</constraints>
    <tone>creative</tone>
  </instruction>
</prompt>
```

## Features in Detail

### 🎨 **Modern UI**
- Responsive design that works on all devices
- Beautiful gradient backgrounds
- Smooth animations and transitions
- Professional color scheme

### ⚡ **Real-time Updates**
- XML preview updates as you type
- Instant formatting and validation
- Live syntax highlighting

### 🔧 **Easy to Use**
- Intuitive form interface
- Clear section organization
- Helpful placeholders and labels
- One-click template loading

### 📱 **Responsive Design**
- Works on desktop, tablet, and mobile
- Adaptive grid layout
- Touch-friendly interface

## Getting Started

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start creating your AI prompts!

No installation or setup required - it's a pure HTML/CSS/JavaScript application that runs in any modern web browser.

## Customization

You can easily customize the app by:
- Adding new templates in `script.js`
- Modifying styles in `styles.css`
- Extending functionality in `script.js`

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with JavaScript support

---

**Happy Prompt Creating!** 🚀
