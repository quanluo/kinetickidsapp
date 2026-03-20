package com.kinetickids.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.kinetickids.entity.Student;
import org.apache.ibatis.annotations.Mapper;

/**
 * 学生 Mapper
 */
@Mapper
public interface StudentMapper extends BaseMapper<Student> {
}
