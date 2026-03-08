import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PalindromeService {
  
  isPalindrome(str: string): boolean {
    // Remove spaces, punctuation, and convert to lowercase
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    // Check if the string is equal to its reverse
    return cleaned === cleaned.split('').reverse().join('');
  }

  getCleanedString(str: string): string {
    return str.toLowerCase().replace(/[^a-z0-9]/g, '');
  }
}
