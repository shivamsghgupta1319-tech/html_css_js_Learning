// Name: Shivam gupta
// Roll No: 2510303486
// Assignment 6 - Question 3

public class Assignment6_Question3 {
    public static void main(String[] args) {
        int[] arr = {4, 9, 2, 9, 7};
        boolean found = false;
        int repeated = 0;

        for (int i = 0; i < arr.length; i++) {
            for (int j = i + 1; j < arr.length; j++) {
                if (arr[i] == arr[j]) {
                    repeated = arr[i];
                    found = true;
                    break;
                }
            }
            if (found) break;
        }

        if (found) {
            System.out.println("Repeated value: " + repeated);
        } else {
            System.out.println("No repeated value");
        }
    }
}
