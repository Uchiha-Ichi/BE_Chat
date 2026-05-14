import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';


@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: (Error & { errors: any }) | any, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const errorInfo = {
      timestamp: new Date().toISOString(),
      path: request.url,
      from: 'event-service',
    };

    console.log('\x1b[33m%s\x1b[0m', 'Exception', exception);

    const isHttpException = exception instanceof HttpException;
    if (isHttpException) {
      const status = exception.getStatus();
      let res = exception.getResponse();

      if (typeof res === 'string') {
        res = {
          statusCode: status,
          message: res,
        };
      }

      return response.status(status).json({
        data: {
          ...res,
          ...errorInfo,
        },
      });
    }
    if (exception.name === 'AxiosError') {
      const { response: axiosRes } = exception;
      return response.status(axiosRes.status).json(axiosRes.data);
    }

    let message: string | string[] =
      exception?.message || 'Internal server error';
    const errors = exception?.errors;
    if (errors && errors.length > 0) {
      const newMessage = [];
      for (const err of errors) {
        if (err?.message) {
          newMessage.push(err.message);
        }
      }
      if (newMessage.length > 0) {
        message = newMessage;
      }
    }

    const status = HttpStatus.INTERNAL_SERVER_ERROR;
    response.status(status).json({
      statusCode: status,
      ...errorInfo,
      message,
    });
  }
}
