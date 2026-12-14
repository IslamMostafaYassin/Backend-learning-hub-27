import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Controller('courses')
export class CoursesController {
  constructor(private readonly courseService: CoursesService) {}

  @Post()
  createCourse(@Body() createCourseDto: CreateCourseDto) {
    return this.courseService.add(createCourseDto);
  }

  @Get(':id')
  findCourseById(@Param('id') id: string) {
    return this.courseService.findById(id);
  }

  @Patch(':id')
  updateCourseById(
    @Param('id') id: string,
    @Body() updateCourseDto: UpdateCourseDto,
  ) {
    return this.courseService.update(id, updateCourseDto);
  }

  @Get()
  findCourseByName(@Query('search') title: string) {
    return this.courseService.findByTitle(title);
  }
}
