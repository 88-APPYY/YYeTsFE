import { enqueueSnackbar } from 'notistack';

/**
 * 统一的API错误处理函数
 * @param error - API调用返回的错误对象
 * @param message - 自定义错误消息前缀
 * @returns 错误消息字符串
 */
export const handleApiError = (error: any, message?: string): string => {
  let errorMessage = message || '操作失败';

  if (error.isAxiosError) {
    // Axios错误处理
    if (error.response) {
      // 服务器返回错误状态码
      errorMessage = `${errorMessage}: ${error.response.data.message || error.response.statusText}`;
    } else if (error.request) {
      // 请求已发送但没有收到响应
      errorMessage = `${errorMessage}: 网络错误，服务器无响应`;
    } else {
      // 请求配置错误
      errorMessage = `${errorMessage}: 请求配置错误: ${error.message}`;
    }
  } else if (error instanceof Error) {
    // 其他类型错误
    errorMessage = `${errorMessage}: ${error.message}`;
  } else {
    // 未知错误类型
    errorMessage = `${errorMessage}: 未知错误`;
  }

  // 显示错误提示
  enqueueSnackbar(errorMessage, { variant: 'error' });

  return errorMessage;
};

/**
 * 可选的错误处理函数，如果不需要显示错误提示，可以使用此函数
 * @param error - API调用返回的错误对象
 * @returns 错误消息字符串
 */
export const handleApiErrorSilent = (error: any): string => {
  let errorMessage = '操作失败';

  if (error.isAxiosError) {
    if (error.response) {
      errorMessage = error.response.data.message || error.response.statusText;
    } else if (error.request) {
      errorMessage = '网络错误，服务器无响应';
    } else {
      errorMessage = `请求配置错误: ${error.message}`;
    }
  } else if (error instanceof Error) {
    errorMessage = error.message;
  } else {
    errorMessage = '未知错误';
  }

  return errorMessage;
};