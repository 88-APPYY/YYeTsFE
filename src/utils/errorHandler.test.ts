import { handleApiError, handleApiErrorSilent } from './errorHandler';
import { enqueueSnackbar } from 'notistack';

// Mock the enqueueSnackbar function
jest.mock('notistack', () => ({
  enqueueSnackbar: jest.fn(),
}));

describe('errorHandler utilities', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    (enqueueSnackbar as jest.Mock).mockClear();
  });

  describe('handleApiError', () => {
    it('should handle Axios response errors correctly', () => {
      const error = {
        isAxiosError: true,
        response: {
          data: { message: '请求失败' },
          statusText: 'Bad Request',
        },
      };

      const result = handleApiError(error, '操作失败');

      expect(result).toBe('操作失败: 请求失败');
      expect(enqueueSnackbar).toHaveBeenCalledWith('操作失败: 请求失败', { variant: 'error' });
    });

    it('should handle Axios request errors correctly', () => {
      const error = {
        isAxiosError: true,
        request: {},
        message: 'Network Error',
      };

      const result = handleApiError(error, '操作失败');

      expect(result).toBe('操作失败: 网络错误，服务器无响应');
      expect(enqueueSnackbar).toHaveBeenCalledWith('操作失败: 网络错误，服务器无响应', { variant: 'error' });
    });

    it('should handle Axios configuration errors correctly', () => {
      const error = {
        isAxiosError: true,
        message: 'Request failed with status code 404',
      };

      const result = handleApiError(error, '操作失败');

      expect(result).toBe('操作失败: 请求配置错误: Request failed with status code 404');
      expect(enqueueSnackbar).toHaveBeenCalledWith('操作失败: 请求配置错误: Request failed with status code 404', { variant: 'error' });
    });

    it('should handle generic Error objects correctly', () => {
      const error = new Error('Generic error message');

      const result = handleApiError(error, '操作失败');

      expect(result).toBe('操作失败: Generic error message');
      expect(enqueueSnackbar).toHaveBeenCalledWith('操作失败: Generic error message', { variant: 'error' });
    });

    it('should handle unknown error types correctly', () => {
      const error = 'Unknown error';

      const result = handleApiError(error as any, '操作失败');

      expect(result).toBe('操作失败: 未知错误');
      expect(enqueueSnackbar).toHaveBeenCalledWith('操作失败: 未知错误', { variant: 'error' });
    });

    it('should use default message when no message is provided', () => {
      const error = new Error('Generic error message');

      const result = handleApiError(error);

      expect(result).toBe('操作失败: Generic error message');
      expect(enqueueSnackbar).toHaveBeenCalledWith('操作失败: Generic error message', { variant: 'error' });
    });
  });

  describe('handleApiErrorSilent', () => {
    it('should handle Axios response errors correctly without showing a snackbar', () => {
      const error = {
        isAxiosError: true,
        response: {
          data: { message: '请求失败' },
          statusText: 'Bad Request',
        },
      };

      const result = handleApiErrorSilent(error);

      expect(result).toBe('请求失败');
      expect(enqueueSnackbar).not.toHaveBeenCalled();
    });

    it('should handle Axios request errors correctly without showing a snackbar', () => {
      const error = {
        isAxiosError: true,
        request: {},
        message: 'Network Error',
      };

      const result = handleApiErrorSilent(error);

      expect(result).toBe('网络错误，服务器无响应');
      expect(enqueueSnackbar).not.toHaveBeenCalled();
    });

    it('should handle generic Error objects correctly without showing a snackbar', () => {
      const error = new Error('Generic error message');

      const result = handleApiErrorSilent(error);

      expect(result).toBe('Generic error message');
      expect(enqueueSnackbar).not.toHaveBeenCalled();
    });

    it('should handle unknown error types correctly without showing a snackbar', () => {
      const error = 'Unknown error';

      const result = handleApiErrorSilent(error as any);

      expect(result).toBe('未知错误');
      expect(enqueueSnackbar).not.toHaveBeenCalled();
    });
  });
});