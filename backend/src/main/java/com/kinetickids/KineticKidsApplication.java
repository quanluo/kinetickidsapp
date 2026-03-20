package com.kinetickids;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Kinetic Kids 少儿体适能管理后端启动类
 */
@SpringBootApplication
@MapperScan("com.kinetickids.mapper")
public class KineticKidsApplication {

    public static void main(String[] args) {
        SpringApplication.run(KineticKidsApplication.class, args);
    }
}
