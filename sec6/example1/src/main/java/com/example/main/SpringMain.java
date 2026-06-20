package com.example.main;
import com.example.config.ProjectConfig;
import com.example.beans.Vehicle;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class SpringMain {
    public static void main(String[] args) {
        var context = new AnnotationConfigApplicationContext(ProjectConfig.class);

        Vehicle vehicle = context.getBean(Vehicle.class);
        System.out.println("Vehicle name from Spring Context is: " + vehicle.getName());

        String hello = context.getBean(String.class);
        System.out.println("Hello from Spring Context is: " + hello);

        Integer number = context.getBean(Integer.class);
        System.out.println("Number from Spring Context is: " + number);
    }
}
