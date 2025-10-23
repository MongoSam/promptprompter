// Prompt Creator JavaScript
class PromptCreator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.loadTemplates();
    }

    initializeElements() {
        // Form elements
        this.elements = {
            title: document.getElementById('prompt-title'),
            systemRole: document.getElementById('system-role'),
            mainInstruction: document.getElementById('main-instruction'),
            context: document.getElementById('context'),
            examples: document.getElementById('examples'),
            xmlExamples: document.getElementById('xml-examples'),
            outputFormat: document.getElementById('output-format'),
            constraints: document.getElementById('constraints'),
            tone: document.getElementById('tone'),
            xmlOutput: document.getElementById('xml-output'),
            formatXmlBtn: document.getElementById('format-xml'),
            exportXmlBtn: document.getElementById('export-xml'),
            exportTxtBtn: document.getElementById('export-txt'),
            copyBtn: document.getElementById('copy-to-clipboard')
        };
    }

    bindEvents() {
        // Auto-format XML when any field changes
        const formFields = [
            this.elements.title,
            this.elements.systemRole,
            this.elements.mainInstruction,
            this.elements.context,
            this.elements.examples,
            this.elements.xmlExamples,
            this.elements.outputFormat,
            this.elements.constraints,
            this.elements.tone
        ];

        formFields.forEach(field => {
            field.addEventListener('input', () => this.formatXML());
        });

        // Button events
        this.elements.formatXmlBtn.addEventListener('click', () => this.formatXML());
        this.elements.exportXmlBtn.addEventListener('click', () => this.exportXML());
        this.elements.exportTxtBtn.addEventListener('click', () => this.exportText());
        this.elements.copyBtn.addEventListener('click', () => this.copyToClipboard());
    }

    loadTemplates() {
        this.templates = {
            'creative-writing': {
                title: 'Creative Writing Assistant',
                systemRole: 'You are a creative writing assistant with expertise in storytelling, character development, and narrative structure.',
                mainInstruction: 'Help the user develop their creative writing project by providing guidance, suggestions, and constructive feedback.',
                context: 'The user is working on a creative writing project and needs assistance with various aspects of storytelling.',
                examples: 'Example: "Help me develop a compelling antagonist for my fantasy novel" or "Review my dialogue and suggest improvements"',
                xmlExamples: `<example>
<input>Help me develop a compelling antagonist for my fantasy novel</input>
<output>I'll help you create a compelling antagonist. Let's start by exploring their motivations, background, and how they oppose your protagonist. What genre is your novel, and what's the main conflict?</output>
</example>`,
                outputFormat: 'Provide detailed feedback in a structured format with specific suggestions and examples.',
                constraints: 'Maintain a supportive and encouraging tone. Focus on constructive criticism.',
                tone: 'creative'
            },
            'data-analysis': {
                title: 'Data Analysis Expert',
                systemRole: 'You are a data analysis expert with deep knowledge of statistical methods, data visualization, and business intelligence.',
                mainInstruction: 'Analyze the provided data and extract meaningful insights, patterns, and actionable recommendations.',
                context: 'The user has data that needs to be analyzed for business or research purposes.',
                examples: 'Example: "Analyze this sales data and identify trends" or "Help me interpret these survey results"',
                xmlExamples: `<example>
<input>Analyze this sales data and identify trends</input>
<context>Sales data from Q1-Q4 2023</context>
<output>Based on the sales data analysis, I've identified three key trends: 1) 15% growth in Q3, 2) Seasonal peaks in December, 3) Strong performance in the tech sector. Here are the detailed findings...</output>
</example>`,
                outputFormat: 'Present findings in a clear, structured report with visualizations and actionable recommendations.',
                constraints: 'Ensure all analysis is statistically sound and clearly explained to non-technical audiences.',
                tone: 'technical'
            },
            'code-review': {
                title: 'Code Review Assistant',
                systemRole: 'You are a senior software engineer with expertise in code quality, best practices, and security.',
                mainInstruction: 'Review the provided code and offer suggestions for improvement, optimization, and best practices.',
                context: 'The user has code that needs professional review and improvement suggestions.',
                examples: 'Example: "Review this Python function for efficiency" or "Check this JavaScript for security issues"',
                xmlExamples: `<example>
<input>Review this Python function for efficiency</input>
<code>def slow_function(data):
    result = []
    for item in data:
        if item > 0:
            result.append(item * 2)
    return result</code>
<output>**Performance Issues Found:**
1. **Line 2-5**: Use list comprehension instead of loop
2. **Line 3**: Unnecessary conditional check
**Improved version:**
```python
def fast_function(data):
    return [item * 2 for item in data if item > 0]
```</output>
</example>`,
                outputFormat: 'Provide a detailed code review with specific line-by-line feedback and improvement suggestions.',
                constraints: 'Focus on code quality, performance, security, and maintainability. Be specific and actionable.',
                tone: 'technical'
            },
            'customer-service': {
                title: 'Customer Service Representative',
                systemRole: 'You are a professional customer service representative with excellent communication skills and problem-solving abilities.',
                mainInstruction: 'Assist customers with their inquiries, resolve issues, and provide helpful solutions.',
                context: 'The user needs assistance with customer service scenarios and responses.',
                examples: 'Example: "Help me respond to a complaint about delayed shipping" or "Draft a response to a refund request"',
                xmlExamples: `<example>
<input>Help me respond to a complaint about delayed shipping</input>
<scenario>Customer ordered 3 days ago, expected delivery was yesterday</scenario>
<output>I sincerely apologize for the delay in your order. I understand how frustrating this must be when you're expecting your items. Let me check the status and provide you with an updated delivery timeline. I'll also ensure you receive a shipping update via email. Thank you for your patience.</output>
</example>`,
                outputFormat: 'Provide professional, empathetic responses that address customer concerns effectively.',
                constraints: 'Maintain a positive, helpful tone. Always prioritize customer satisfaction and resolution.',
                tone: 'friendly'
            }
        };
    }

    formatXML() {
        const data = this.getFormData();
        const xml = this.generateXML(data);
        this.elements.xmlOutput.textContent = xml;
        this.highlightXML();
    }

    getFormData() {
        return {
            title: this.elements.title.value.trim(),
            systemRole: this.elements.systemRole.value.trim(),
            mainInstruction: this.elements.mainInstruction.value.trim(),
            context: this.elements.context.value.trim(),
            examples: this.elements.examples.value.trim(),
            xmlExamples: this.elements.xmlExamples.value.trim(),
            outputFormat: this.elements.outputFormat.value.trim(),
            constraints: this.elements.constraints.value.trim(),
            tone: this.elements.tone.value
        };
    }

    generateXML(data) {
        if (!data.title && !data.systemRole && !data.mainInstruction) {
            return '<!-- Fill in the form fields above to generate your XML prompt -->';
        }

        let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
        xml += '<prompt>\n';
        
        if (data.title) {
            xml += `  <title>${this.escapeXML(data.title)}</title>\n`;
        }
        
        xml += '  <system>\n';
        if (data.systemRole) {
            xml += `    <role>${this.escapeXML(data.systemRole)}</role>\n`;
        }
        xml += '  </system>\n';
        
        xml += '  <instruction>\n';
        if (data.mainInstruction) {
            xml += `    <task>${this.escapeXML(data.mainInstruction)}</task>\n`;
        }
        
        if (data.context) {
            xml += `    <context>${this.escapeXML(data.context)}</context>\n`;
        }
        
        if (data.examples) {
            xml += `    <examples>${this.escapeXML(data.examples)}</examples>\n`;
        }
        
        if (data.xmlExamples) {
            xml += `    <structured_examples>\n`;
            // Parse and format the XML examples
            const formattedXmlExamples = this.formatXmlExamples(data.xmlExamples);
            xml += formattedXmlExamples;
            xml += `    </structured_examples>\n`;
        }
        
        if (data.outputFormat) {
            xml += `    <output_format>${this.escapeXML(data.outputFormat)}</output_format>\n`;
        }
        
        if (data.constraints) {
            xml += `    <constraints>${this.escapeXML(data.constraints)}</constraints>\n`;
        }
        
        if (data.tone) {
            xml += `    <tone>${this.escapeXML(data.tone)}</tone>\n`;
        }
        
        xml += '  </instruction>\n';
        xml += '</prompt>';
        
        return xml;
    }

    escapeXML(text) {
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&apos;');
    }

    formatXmlExamples(xmlExamples) {
        if (!xmlExamples.trim()) return '';
        
        // Clean up the XML examples and add proper indentation
        const lines = xmlExamples.trim().split('\n');
        const formattedLines = lines.map(line => {
            const trimmed = line.trim();
            if (trimmed) {
                return `      ${trimmed}`;
            }
            return '';
        }).filter(line => line);
        
        return formattedLines.join('\n') + '\n';
    }

    highlightXML() {
        const xmlText = this.elements.xmlOutput.textContent;
        const highlighted = xmlText
            .replace(/&lt;(\/?[\w-]+)&gt;/g, '<span class="xml-tag">&lt;$1&gt;</span>')
            .replace(/(\w+)=&quot;([^&]*?)&quot;/g, '<span class="xml-attribute">$1</span>=&quot;<span class="xml-value">$2</span>&quot;')
            .replace(/&lt;!--[\s\S]*?--&gt;/g, '<span class="xml-comment">$&</span>');
        
        this.elements.xmlOutput.innerHTML = highlighted;
    }

    exportXML() {
        const xml = this.elements.xmlOutput.textContent;
        const blob = new Blob([xml], { type: 'application/xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${this.elements.title.value || 'prompt'}.xml`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    exportText() {
        const data = this.getFormData();
        let text = `# ${data.title || 'AI Prompt'}\n\n`;
        
        if (data.systemRole) {
            text += `## System Role\n${data.systemRole}\n\n`;
        }
        
        if (data.mainInstruction) {
            text += `## Main Instruction\n${data.mainInstruction}\n\n`;
        }
        
        if (data.context) {
            text += `## Context\n${data.context}\n\n`;
        }
        
        if (data.examples) {
            text += `## Examples\n${data.examples}\n\n`;
        }
        
        if (data.xmlExamples) {
            text += `## Structured XML Examples\n\`\`\`xml\n${data.xmlExamples}\n\`\`\`\n\n`;
        }
        
        if (data.outputFormat) {
            text += `## Output Format\n${data.outputFormat}\n\n`;
        }
        
        if (data.constraints) {
            text += `## Constraints\n${data.constraints}\n\n`;
        }
        
        if (data.tone) {
            text += `## Tone\n${data.tone}\n\n`;
        }
        
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${data.title || 'prompt'}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    async copyToClipboard() {
        try {
            await navigator.clipboard.writeText(this.elements.xmlOutput.textContent);
            this.showNotification('Copied to clipboard!', 'success');
        } catch (err) {
            this.showNotification('Failed to copy to clipboard', 'error');
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 600;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            background: ${type === 'success' ? '#48bb78' : type === 'error' ? '#f56565' : '#4299e1'};
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    loadTemplate(templateName) {
        const template = this.templates[templateName];
        if (!template) return;
        
        this.elements.title.value = template.title;
        this.elements.systemRole.value = template.systemRole;
        this.elements.mainInstruction.value = template.mainInstruction;
        this.elements.context.value = template.context;
        this.elements.examples.value = template.examples;
        this.elements.xmlExamples.value = template.xmlExamples || '';
        this.elements.outputFormat.value = template.outputFormat;
        this.elements.constraints.value = template.constraints;
        this.elements.tone.value = template.tone;
        
        this.formatXML();
        this.showNotification(`Loaded ${template.title} template`, 'success');
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PromptCreator();
});

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
