# Performance

The frontend lazy-loads DoctorPanel, producing a separate JavaScript chunk. Historical genuine output is retained in `docs/performance/build-after-lazy.txt`; the original baseline was not captured and should not be inferred.

The doctor list uses node-cache with a 60-second TTL and `doctors:all`. A first request is MISS, repeated requests are HIT, and availability updates invalidate the key. Appointment lookups are supported by compound indexes. Reminder processing yields to the event loop and does not delay the booking response.

For multiple instances, replace node-cache with Redis, EventEmitter with a durable queue such as BullMQ, and retain the MongoDB active-slot uniqueness constraint. Measure cache latency in the target deployment instead of assuming HIT is faster.
