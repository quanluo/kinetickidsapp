package com.kinetickids.controller;

import com.kinetickids.dto.Result;
import com.kinetickids.entity.Student;
import com.kinetickids.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 学生管理控制器
 */
@RestController
@RequestMapping("/api/students")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService studentService;

    /**
     * 查询学生列表（支持搜索和筛选）
     */
    @GetMapping
    public Result<List<Student>> list(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String status) {
        return Result.success(studentService.listStudents(keyword, status));
    }

    /**
     * 获取单个学生详情
     */
    @GetMapping("/{id}")
    public Result<Student> getById(@PathVariable Long id) {
        Student student = studentService.getById(id);
        if (student == null) {
            return Result.error(404, "学生不存在");
        }
        return Result.success(student);
    }

    /**
     * 新增学生
     */
    @PostMapping
    public Result<Student> add(@RequestBody Student student) {
        studentService.save(student);
        return Result.success(student);
    }

    /**
     * 更新学生信息
     */
    @PutMapping("/{id}")
    public Result<Void> update(@PathVariable Long id, @RequestBody Student student) {
        student.setId(id);
        studentService.updateById(student);
        return Result.success();
    }

    /**
     * 查询即将到期的学生
     */
    @GetMapping("/expiring")
    public Result<List<Student>> listExpiring() {
        return Result.success(studentService.listExpiringStudents());
    }

    /**
     * 删除学生 (Admin API)
     */
    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        studentService.removeById(id);
        return Result.success();
    }
}
