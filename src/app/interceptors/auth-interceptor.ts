import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2IiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvbmFtZWlkZW50aWZpZXIiOiI2IiwiZW1haWwiOiJuaW1hbEBzdHVkZW50LmxrIiwibmFtZSI6Ik5pbWFsIFBlcmVyYSIsImh0dHA6Ly9zY2hlbWFzLm1pY3Jvc29mdC5jb20vd3MvMjAwOC8wNi9pZGVudGl0eS9jbGFpbXMvcm9sZSI6IlN0dWRlbnQiLCJqdGkiOiI0YmM2MTk3ZmNkZjA0NDdmYjIwN2JmYjEzNjAyMzVhYyIsImV4cCI6MTc4OTA5OTAyOSwiaXNzIjoiVW5pY29tVGljQXBpIiwiYXVkIjoiVW5pY29tVGljU3R1ZGVudHMifQ.WzIXFvoer4JiLXB-9C6zWtwXJ-BrVCbJn9sIXlOMdL4';

  if (!token) {
    return next(req);
  }

  const clone = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  });

  return next(clone);
};
