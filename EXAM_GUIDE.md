# Exam Creation Guide

This guide explains how to create exams with questions through the API.

## Using Postman/API Client

### Create Exam with Questions

**POST** `http://localhost:5000/api/exams`

**Headers:**
```
Authorization: Bearer <admin_token>
Content-Type: application/json
```

**Body:**
```json
{
  "title": "Basic Waste Management",
  "description": "Learn about waste segregation and disposal",
  "passingScore": 60,
  "coinsReward": 100,
  "questions": [
    {
      "question": "What are the three main types of waste?",
      "options": [
        "Organic, plastic, paper",
        "Organic, inorganic, hazardous",
        "Plastic, metal, glass",
        "Food, water, air"
      ],
      "correctAnswer": 1
    },
    {
      "question": "Which waste takes the longest to decompose?",
      "options": [
        "Paper (2-5 years)",
        "Plastic (400-1000 years)",
        "Glass (1 million years)",
        "Food (1-2 months)"
      ],
      "correctAnswer": 2
    },
    {
      "question": "What is composting?",
      "options": [
        "Throwing waste in landfill",
        "Breaking down organic waste for soil",
        "Burning waste",
        "Mixing different wastes"
      ],
      "correctAnswer": 1
    },
    {
      "question": "Which of these is NOT recyclable?",
      "options": [
        "Aluminum cans",
        "Plastic bottles",
        "Styrofoam cups",
        "Glass bottles"
      ],
      "correctAnswer": 2
    },
    {
      "question": "What is the 'Reduce, Reuse, Recycle' order for?",
      "options": [
        "Random ranking",
        "Priority in waste management",
        "Alphabetical order",
        "Date of discovery"
      ],
      "correctAnswer": 1
    }
  ]
}
```

## Important Notes

### Question Structure

Each question requires:
- `question` - The question text
- `options` - Array of 4 answer options
- `correctAnswer` - Zero-based index (0, 1, 2, or 3)

### Example Explanations

**correctAnswer: 0** = First option (index 0) is correct
**correctAnswer: 1** = Second option (index 1) is correct
**correctAnswer: 2** = Third option (index 2) is correct
**correctAnswer: 3** = Fourth option (index 3) is correct

## Sample Exams Ready to Use

### Exam 1: Recycling Basics
```json
{
  "title": "Recycling Basics",
  "description": "Test your knowledge about recycling",
  "passingScore": 70,
  "coinsReward": 50,
  "questions": [
    {
      "question": "Which material is most recyclable?",
      "options": ["Plastic bags", "Aluminum", "Dirty tissue", "Batteries"],
      "correctAnswer": 1
    },
    {
      "question": "How many times can aluminum be recycled?",
      "options": ["5 times", "10 times", "Infinitely", "Only once"],
      "correctAnswer": 2
    },
    {
      "question": "What is a recycling bin symbol called?",
      "options": ["Eco mark", "Möbius loop", "Green triangle", "Recycle sign"],
      "correctAnswer": 1
    },
    {
      "question": "Should you rinse containers before recycling?",
      "options": ["No", "Yes", "Only glass", "Only plastic"],
      "correctAnswer": 1
    }
  ]
}
```

### Exam 2: Environmental Awareness
```json
{
  "title": "Environmental Awareness",
  "description": "Test your environmental knowledge",
  "passingScore": 60,
  "coinsReward": 75,
  "questions": [
    {
      "question": "What is the leading cause of ocean pollution?",
      "options": ["Oil spills", "Plastic waste", "Chemical runoff", "Noise"],
      "correctAnswer": 1
    },
    {
      "question": "How long does it take for a plastic bottle to decompose?",
      "options": ["5 years", "50 years", "200 years", "400+ years"],
      "correctAnswer": 3
    },
    {
      "question": "Which country has the best waste management?",
      "options": ["China", "USA", "Sweden", "India"],
      "correctAnswer": 2
    },
    {
      "question": "What percentage of plastic ever produced still exists?",
      "options": ["10%", "25%", "50%", "80%"],
      "correctAnswer": 3
    },
    {
      "question": "What is the main source of microplastics in oceans?",
      "options": ["Paint", "Microbeads", "Tire wear", "All of above"],
      "correctAnswer": 3
    }
  ]
}
```

### Exam 3: Waste Segregation
```json
{
  "title": "Waste Segregation",
  "description": "Learn proper waste segregation",
  "passingScore": 65,
  "coinsReward": 60,
  "questions": [
    {
      "question": "What color bin is for organic waste?",
      "options": ["Yellow", "Red", "Green", "Blue"],
      "correctAnswer": 2
    },
    {
      "question": "Where should hazardous waste be disposed?",
      "options": ["Regular trash", "Special facility", "Recycling", "Compost"],
      "correctAnswer": 1
    },
    {
      "question": "What should you do with old electronics?",
      "options": ["Throw away", "E-waste facility", "Bury", "Burn"],
      "correctAnswer": 1
    },
    {
      "question": "Can food waste go in regular recycling?",
      "options": ["Yes", "No", "Sometimes", "Only cooked"],
      "correctAnswer": 1
    }
  ]
}
```

## Taking Exams

When users take exams, they submit answers like this:

**POST** `http://localhost:5000/api/exams/:id/submit`

**Body:**
```json
{
  "answers": [1, 2, 1, 0]
}
```

- **answers** is an array of indices (0, 1, 2, 3)
- Each index corresponds to the selected option for each question in order

## Response on Exam Completion

```json
{
  "passed": true,
  "score": 4,
  "percentage": 80,
  "message": "Exam passed!",
  "certificate": {
    "id": "61234567890",
    "number": "CERT-1694567890123"
  }
}
```

## Tips for Creating Good Exams

1. **Clear Questions** - Use simple, clear language
2. **Balanced Options** - Make wrong answers plausible
3. **Fair Passing Score** - Set realistic targets (60-70%)
4. **Good Rewards** - Use coins to encourage participation  
5. **Variety** - Mix different difficulty levels
6. **Relevance** - Keep questions focused on waste management

## Tips for Users Taking Exams

- Read questions carefully
- Review before submitting
- Retake if you don't pass first time
- Learn to improve for next attempts
- Share certificates on social media!
