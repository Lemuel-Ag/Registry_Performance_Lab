import { performance } from 'node:perf_hooks';

/**
 * University of Pittsburgh Bradford - CIST 0265
 * Homework: Real-World Performance Analysis
 */

// TASK 1: Define Student interface
interface Student {
    id: number;
    name: string;
}

class StudentRegistry {
    // TASK 2
    private students: Student[] = [];

    // TASK 3
    addStudent(s: Student): void {
        this.students.push(s);
    }

    /**
     * TASK 4: Linear Search O(n)
     */
    findStudentLinear(id: number): Student | undefined {
        for (const student of this.students) {
            if (student.id === id) {
                return student;
            }
        }
        return undefined;
    }

    /**
     * TASK 5: Quadratic Duplicate Check O(n^2)
     */
    hasDuplicateNames(): boolean {
        for (let i = 0; i < this.students.length; i++) {
            for (let j = i + 1; j < this.students.length; j++) {
                if (this.students[i].name === this.students[j].name) {
                    return true;
                }
            }
        }
        return false;
    }

    /**
     * TASK 6: Performance Measurement
     */
    runPerformanceTest(): void {
        const testSizes = [10, 100, 1000, 5000];

        const results = testSizes.map(n => {
            this.students = [];

            for (let i = 0; i < n; i++) {
                this.addStudent({ id: i, name: `Student ${i}` });
            }

            // --- TIME THE LINEAR SEARCH ---
            const linearStart = performance.now();
            this.findStudentLinear(-1);
            const linearEnd = performance.now();
            const linearTime = linearEnd - linearStart;

            // --- TIME THE QUADRATIC CHECK ---
            const quadStart = performance.now();
            this.hasDuplicateNames();
            const quadEnd = performance.now();
            const quadraticTime = quadEnd - quadStart;

            return {
                "Input Size (n)": n.toLocaleString(),
                "Linear (ms)": linearTime.toFixed(4),
                "Quadratic (ms)": quadraticTime.toFixed(4)
            };
        });

        console.log("\n--- Lab Results: Algorithmic Growth ---");
        console.table(results);
    }
}

const registry = new StudentRegistry();
registry.runPerformanceTest();