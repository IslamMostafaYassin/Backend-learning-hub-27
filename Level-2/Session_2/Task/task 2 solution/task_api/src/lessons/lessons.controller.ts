import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { LessonsService } from './lessons.service';

@Controller('courses/:courseId/lessons')
export class LessonsController {
  constructor(private readonly lessonService: LessonsService) {}

  @Post()
  createLesson(
    @Param('courseId') courseId: string,
    @Body() createLessonDto: CreateLessonDto,
  ) {
    return this.lessonService.add(courseId, createLessonDto);
  }

  @Get()
  getLessonById(@Param('courseId') courseId: string) {
    return this.lessonService.getByCourseId(courseId);
  }

  @Delete(':lessonId')
  deleteLessonById(
    @Param('courseId') courseId: string,
    @Param('lessonId') lessonId: string,
  ) {
    return this.lessonService.deleteById(courseId, lessonId);
  }
}
