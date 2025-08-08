import {
  Controller,
  Get,
  HttpCode,
  Post,
  Req,
  Request,
  Header,
  Redirect,
  Query,
  Param,
  Response,
  Res,
  HttpStatus,
  ParseIntPipe,
} from '@nestjs/common';

// import { Response } from 'express';
import { concatAll } from 'rxjs';
// import { AppService } from './app.service';

@Controller()
export class AppController {
  // constructor(private readonly appService: AppService) {}

  @Get('docs')
  @Redirect('https://nestjs.com', 302)
  getAll(@Query('version') version) {
    if (version && version === '5') {
      return { url: 'https://docs.nestjs.com/v5/' };
    }
  }

  @Get(':id')
  findone(@Param('id', ParseIntPipe) id: number): string {
    return `this ${id}`;
  }



  @Post()
  create(): string {
    return 'post';
  }
}
