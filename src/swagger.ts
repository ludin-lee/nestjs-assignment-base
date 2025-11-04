import { INestApplication } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

export async function setupSwagger(app: INestApplication): Promise<void> {
  const config = new DocumentBuilder()
    .setTitle('NestJS Assignment API') // API 문서 제목
    .setDescription('과제 제출용 NestJS 백엔드 API 명세서') // API 문서 설명
    .setVersion('1.0') // API 버전
    .addBearerAuth() // JWT 인증을 위한 Bearer 토큰 설정 추가 (선택 사항)
    .build();

  // 설정 객체를 바탕으로 API 문서를 생성하고, '/api' 경로에 Swagger UI를 띄웁니다.
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  // 비동기 처리를 위해 명시적으로 Promise를 반환합니다.
  return Promise.resolve();
}
