import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { QuizQuestion } from '../models/quiz.model';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css']
})
export class QuizComponent implements OnInit {
  quizForm: FormGroup;
  qBank: QuizQuestion[] = [];
  showResults = false;
  score = 0;
  isLoading = true;

  constructor(private fb: FormBuilder) {
    this.quizForm = this.fb.group({});
  }

  ngOnInit() {
    this.loadQuizQuestions();
  }

  loadQuizQuestions() {
    // Simulate API call delay
    setTimeout(() => {
      this.qBank = [
        { id: 1, question: 'What is the capital of France?', options: ['London', 'Berlin', 'Paris', 'Madrid'], answer: 'Paris' },
        { id: 2, question: 'Which language is used for web apps?', options: ['PHP', 'Python', 'Javascript', 'All'], answer: 'Javascript' },
        { id: 3, question: 'What is Angular?', options: ['A programming language', 'A framework', 'A database', 'An operating system'], answer: 'A framework' },
        { id: 4, question: 'Which of the following is not a JavaScript framework?', options: ['React', 'Vue', 'Angular', 'Laravel'], answer: 'Laravel' },
        { id: 5, question: 'What does CSS stand for?', options: ['Computer Style Sheets','Creative Style System','Cascading Style Sheets','Colorful Style Sheets'], answer: 'Cascading Style Sheets' }
      ];

      // Initialize form controls (make each required); use null initial value
      this.qBank.forEach(question => {
        const controlName = question.id.toString();
        if (!this.quizForm.contains(controlName)) {
          this.quizForm.addControl(controlName, this.fb.control<string | null>(null, Validators.required));
        }
        // ensure selected is cleared
        question.selected = null;
      });

      this.isLoading = false;
    }, 1000);
  }

  onSubmit() {
    this.quizForm.markAllAsTouched();
    if (this.quizForm.valid) {
      this.showResults = true;
      this.calculateScore();
    }
  }

  calculateScore() {
    this.score = 0;
    this.qBank.forEach(question => {
      const control = this.quizForm.get(question.id.toString());
      const selectedAnswer: string | null = control?.value ?? null;
      question.selected = selectedAnswer;

      if (selectedAnswer !== null && selectedAnswer === question.answer) {
        this.score++;
      }
    });
  }

  resetQuiz() {
    this.quizForm.reset();
    this.showResults = false;
    this.score = 0;
    this.qBank.forEach(question => {
      question.selected = null;
    });
  }

  isAllQuestionsAnswered(): boolean {
    return this.qBank.every(question => {
      const val = this.quizForm.get(question.id.toString())?.value;
      return val !== null && val !== '';
    });
  }

  getScoreClass(): string {
    if (this.qBank.length === 0) return 'score-poor';
    const percentage = (this.score / this.qBank.length) * 100;
    if (percentage >= 80) return 'score-excellent';
    if (percentage >= 60) return 'score-good';
    return 'score-poor';
  }

  getScoreMessage(): string {
    if (this.qBank.length === 0) return 'Keep practicing! 📚';
    const percentage = (this.score / this.qBank.length) * 100;
    if (percentage >= 80) return 'Excellent! 🎉';
    if (percentage >= 60) return 'Good job! 👍';
    if (percentage >= 40) return 'Not bad! 💪';
    return 'Keep practicing! 📚';
  }
}
