import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PalindromeService } from '../services/palindrome.service';

@Component({
  selector: 'app-palindrome-checker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './palindrome-checker.html',
  styleUrl: './palindrome-checker.css',
})
export class PalindromeChecker {
  inputString: string = '';
  result: string = '';
  isPalindrome: boolean | null = null;
  cleanedString: string = '';

  constructor(private palindromeService: PalindromeService) {}

  checkPalindrome(): void {
    if (!this.inputString.trim()) {
      this.result = 'Please enter a string';
      this.isPalindrome = null;
      this.cleanedString = '';
      return;
    }

    this.cleanedString = this.palindromeService.getCleanedString(this.inputString);
    this.isPalindrome = this.palindromeService.isPalindrome(this.inputString);
    
    if (this.isPalindrome) {
      this.result = '✓ This is a palindrome!';
    } else {
      this.result = '✗ This is not a palindrome';
    }
  }

  clear(): void {
    this.inputString = '';
    this.result = '';
    this.isPalindrome = null;
    this.cleanedString = '';
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.checkPalindrome();
    }
  }
}
