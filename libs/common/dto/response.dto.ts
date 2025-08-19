export class SuccessResponse {
  success: boolean;
  message: string;
  data?: any;

  constructor(message: string = "Success", data?: any) {
    this.success = true;
    this.message = message;
    this.data = data;
  }

  static create(message: string = "Success", data?: any): SuccessResponse {
    return new SuccessResponse(message, data);
  }
}
