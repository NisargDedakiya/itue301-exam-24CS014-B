# Performance

The frontend lazy-loads DoctorPanel, producing a separate JavaScript chunk. The latest verified build produced a 277.16 kB main JavaScript bundle (87.46 kB gzip), 11.28 kB CSS (3.22 kB gzip), and a 3.53 kB DoctorPanel chunk (1.26 kB gzip). Historical genuine output is retained in `docs/performance/build-after-lazy.txt`; the original baseline was not captured and should not be inferred.

The doctor list uses node-cache with a 60-second TTL and `doctors:all`. A first request is MISS, repeated requests are HIT, and availability updates invalidate the key. Appointment lookups are supported by compound indexes. Reminder processing yields to the event loop and does not delay the booking response.

For multiple instances, replace node-cache with Redis, EventEmitter with a durable queue such as BullMQ, and retain the MongoDB active-slot uniqueness constraint. Measure cache latency in the target deployment instead of assuming HIT is faster.
