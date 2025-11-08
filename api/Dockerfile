FROM debian:bookworm-slim

WORKDIR /app

ARG OWNER=doodler

RUN groupadd -r $OWNER && \
    useradd -r -g $OWNER $OWNER

COPY --chown=$OWNER:$OWNER ./resources ./resources
COPY --chown=$OWNER:$OWNER ./dist/mayhem-map ./mayhem-map

RUN chown $OWNER:$OWNER /app

USER $OWNER

EXPOSE 3000

CMD ["./mayhem-map"]