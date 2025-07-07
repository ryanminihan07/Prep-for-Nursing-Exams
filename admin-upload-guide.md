# Question Upload Guide

## Three Ways to Upload Questions

### 1. Admin Interface (Best for Individual Questions)
- Navigate to `/admin` → Quiz Management  
- Click "Add New Quiz"
- Fill in quiz details and add questions in JSON format

### 2. Bulk Upload Scripts (Best for Many Questions)
Run these scripts from the command line:

```bash
# Upload sample questions to existing courses
node upload-course-questions.js

# Upload practice test questions
node bulk-upload-questions.js

# Upload questions from text files
node upload-questions.js
```

### 3. File Upload (Through Admin Interface)
- Go to `/admin/upload`
- Select a properly formatted file
- Upload questions in bulk

## Question Format
Questions should follow this structure:

```json
{
  "topicId": "course-topic-id",
  "topicName": "Display Name", 
  "category": "Subject Category",
  "difficulty": "easy|medium|hard",
  "questionText": "Your question here?",
  "options": [
    { "id": "a", "text": "Option A" },
    { "id": "b", "text": "Option B" },
    { "id": "c", "text": "Option C" },
    { "id": "d", "text": "Option D" }
  ],
  "correctAnswer": "a",
  "explanation": "Detailed explanation of why this answer is correct",
  "orderIndex": 1
}
```

## Course Topics Available
Based on your current courses:

### TEAS 7 Topics:
- `teas-mathematics` - Math problems
- `teas-science` - Biology, Chemistry, Physics  
- `teas-reading` - Reading comprehension
- `teas-english` - Grammar and language

### NCLEX Topics:
- `nclex-fundamentals` - Basic nursing concepts
- `nclex-medical-surgical` - Med-surg nursing
- `nclex-pharmacology` - Drug administration
- `nclex-mental-health` - Psychiatric nursing
- `nclex-maternal` - Maternity nursing
- `nclex-pediatric` - Child nursing

### HESI A2 Topics:
- `hesi-math` - Mathematics
- `hesi-reading` - Reading comprehension
- `hesi-vocabulary` - Vocabulary and general knowledge
- `hesi-grammar` - Grammar
- `hesi-biology` - Biology
- `hesi-chemistry` - Chemistry
- `hesi-anatomy` - Anatomy and physiology
- `hesi-physics` - Physics

## Quick Start
1. Use the sample script: `node upload-course-questions.js`
2. Check questions appear in admin panel at `/admin/questions`
3. Test questions on practice pages like `/practice/topics`

## Tips
- Keep questions concise and clear
- Always provide detailed explanations
- Use realistic medical scenarios for NCLEX questions
- Include calculations for math problems
- Test upload with a few questions first