FROM alpine:3.24 AS server
RUN apk add --no-cache curl minio
ENTRYPOINT ["minio"]

FROM alpine:3.24 AS client
RUN apk add --no-cache minio-client
