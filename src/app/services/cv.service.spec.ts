import { TestBed } from '@angular/core/testing';
import { CvService } from './cv.service';

describe('CvService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('deletes only the CV with the given id', () => {
    const service = TestBed.inject(CvService);
    const originalIds = service.cvs().map((cv) => cv.id);

    service.deleteCv(2);

    expect(service.cvs().map((cv) => cv.id)).toEqual(originalIds.filter((id) => id !== 2));
  });
});
