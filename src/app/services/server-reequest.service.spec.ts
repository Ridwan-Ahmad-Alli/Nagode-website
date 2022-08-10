import { TestBed } from '@angular/core/testing';

import { ServerReequestService } from './server-reequest.service';

describe('ServerReequestService', () => {
  let service: ServerReequestService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServerReequestService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
