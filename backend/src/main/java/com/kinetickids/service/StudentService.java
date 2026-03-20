package com.kinetickids.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.kinetickids.entity.Student;
import com.kinetickids.mapper.StudentMapper;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 学生服务
 */
@Service
public class StudentService extends ServiceImpl<StudentMapper, Student> {

    /**
     * 查询学生列表（支持搜索和筛选）
     */
    public List<Student> listStudents(String keyword, String status) {
        LambdaQueryWrapper<Student> wrapper = new LambdaQueryWrapper<>();

        // 关键词搜索（姓名或手机号）
        if (keyword != null && !keyword.isEmpty()) {
            wrapper.and(w -> w.like(Student::getName, keyword)
                              .or()
                              .like(Student::getPhone, keyword));
        }

        // 按状态筛选
        if (status != null && !status.isEmpty()) {
            wrapper.eq(Student::getStatus, status);
        }

        wrapper.orderByDesc(Student::getCreatedAt);
        return this.list(wrapper);
    }

    /**
     * 查询指定家长的子女列表
     */
    public List<Student> listByParent(Long parentUserId) {
        LambdaQueryWrapper<Student> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Student::getParentUserId, parentUserId);
        return this.list(wrapper);
    }

    /**
     * 查询即将到期的学生（剩余课时 <= 3）
     */
    public List<Student> listExpiringStudents() {
        LambdaQueryWrapper<Student> wrapper = new LambdaQueryWrapper<>();
        wrapper.le(Student::getRemainingHours, 3)
               .eq(Student::getStatus, "ACTIVE");
        return this.list(wrapper);
    }
}
