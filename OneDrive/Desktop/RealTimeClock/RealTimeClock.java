import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

public class RealTimeClock {
    public static void main(String[] args) throws InterruptedException {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("HH:mm:ss");

        while (true) {
            LocalTime currentTime = LocalTime.now();
            System.out.print("\rCurrent Time: " + currentTime.format(formatter));
            Thread.sleep(1000); // Wait 1 second
        }
    }
}