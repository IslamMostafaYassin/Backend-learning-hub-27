import { Injectable, NotFoundException } from '@nestjs/common';
import { Course } from './interface/course.interface';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {
  private id = 0;
  private courses: Course[] = [];

  add(createCourseDto: CreateCourseDto) {
    const newCourse: Course = {
      id: this.id,
      ...createCourseDto,
    };
    this.courses.push(newCourse);
    this.id++;
    return newCourse;
  }

  findById(id: string) {
    const foundCourse: Course | undefined = this.courses.find(
      (course) => course.id === Number(id),
    );
    if (!foundCourse) {
      throw new NotFoundException();
    }
    return foundCourse;
  }

  update(id: string, updateCourseDto: UpdateCourseDto) {
    let updatedCourse: Course = this.findById(id);
    const idx = this.courses.findIndex((course) => course.id === Number(id));
    return (this.courses[idx] = { ...updatedCourse, ...updateCourseDto });
  }

  findByTitle(title: string) {
    const foundCourse = this.courses.find((course) =>
      course.title.toLowerCase().includes(title.toLowerCase()),
    );
    if (!foundCourse) {
      throw new NotFoundException();
    }
    return foundCourse;
  }
}
