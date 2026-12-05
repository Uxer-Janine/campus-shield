FROM python:3.12-alpine

# Create an unprivileged user to run the zero-log server
RUN adduser -D -H -s /sbin/nologin campusshield

WORKDIR /app
COPY index.html report.html safety.html favicon.svg ./
COPY assets ./assets
COPY onion/server.py ./onion/server.py

USER campusshield

ENV CAMPUSSHIELD_HOST=0.0.0.0
ENV CAMPUSSHIELD_PORT=8080

EXPOSE 8080

CMD ["python3", "onion/server.py"]
