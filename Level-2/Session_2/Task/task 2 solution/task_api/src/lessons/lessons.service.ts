import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Lesson } from './interface/lesson.interface';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { CoursesService } from '../courses/courses.service';

@Injectable()
export class LessonsService {
  private id = 0;
  private lessons: Lesson[] = [];

  constructor(private readonly courseService: CoursesService) {}

  private isValidOrder(newLesson: Lesson) {
    const { courseId, order } = newLesson;
    for (let lesson of this.lessons) {
      if (lesson.courseId === Number(courseId) && lesson.order === order) {
        return false;
      }
    }
    return true;
  }

  add(courseId: string, createLessonDto: CreateLessonDto) {
    const newLesson = {
      id: this.id,
      courseId: Number(courseId),
      ...createLessonDto,
    };
    if (!this.isValidOrder(newLesson)) {
      throw new BadRequestException('invalid order');
    }
    this.lessons.push(newLesson);
    this.id++;
    return newLesson;
  }

  getByCourseId(courseId: string) {
    const courseLessons = this.lessons.filter(
      (lesson) => lesson.courseId === Number(courseId),
    );
    if (!courseLessons.length) {
      throw new NotFoundException();
    }
    return courseLessons;
  }

  deleteById(courseId: string, id: string) {
    const idx = this.lessons.findIndex(
      (lesson) =>
        lesson.id === Number(id) && lesson.courseId === Number(courseId),
    );
    if (idx === -1) {
      throw new NotFoundException();
    }
    const deletedLesson = this.lessons[idx];
    this.lessons.splice(idx, 1);
    return deletedLesson;
  }

  //reorder is gonna be very inefficient and useless for an in memory array so i will not implement it

  //   reorder(courseId: string, newCourseLessons:) {
  //     const courseLessons = this.lessons.find(
  //       (lesson) => lesson.courseId === Number(courseId),
  //     );
  //   }
}
