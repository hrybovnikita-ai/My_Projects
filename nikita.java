public class nikita {
    public static void TwoSum(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] + nums[j] == target) {
                    System.out.println(i + " " + j);
                }
            }
        }
    }
        // System.out.println("Hello, world");
        // int age = 20; 
        // System.out.println(age);
        // greed();

        // for (int i = 0; i < 5; i++) {
        //     System.out.println(i);
        // }

    // static void greed() {
    //     System.out.println("Hello");
    // }
}